const fs = require('fs');
const path = require('path');

const listUrl = 'https://www.xiangha.com/caipu/c-jiachang/';

async function fetchHomeCooking() {
  try {
    const response = await fetch(listUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    const html = await response.text();
    const recipes = [];
    
    // Fallback: Use simple regex matching for each field independently and zip them
    // This is less robust but works better with messy/compressed HTML
    
    // 1. Find all recipe links and titles
    // Format: <a href="https://www.xiangha.com/caipu/123.html" ... title="Name">
    // const linkTitleRegex = /href="(https:\/\/www\.xiangha\.com\/caipu\/\d+\.html)"[^>]*title="([^"]+)"/g;
    
    // 2. Find all images
    // Format: <img ... src="..."> (check for data-src in same context if possible, but let's try simple first)
    // The structure is usually: <a> <img ...> ... <p class="name"> ... <p class="info"> ... </a>
    
    // Let's try to match the whole block for a single recipe item again, but be very permissive
    // Look for <a ... href="...caipu..." ...> ... </a>
    
    const aTagRegex = /<a[^>]+href="(https:\/\/www\.xiangha\.com\/caipu\/\d+\.html)"[^>]*>([\s\S]*?)<\/a>/g;
    
    let match;
    while ((match = aTagRegex.exec(html)) !== null) {
      if (recipes.length >= 20) break;
      
      const link = match[1];
      const content = match[2];
      
      // Extract title
      const titleMatch = content.match(/title="([^"]+)"/) || match[0].match(/title="([^"]+)"/);
      // Sometimes title is in the <a> tag attributes, sometimes inside
      
      // If title not found in content, check the full match (which includes the opening a tag)
      let title = titleMatch ? titleMatch[1] : '';
      
      // Extract image
      let img = '';
      const imgMatch = content.match(/src="([^"]+)"/);
      if (imgMatch) {
        img = imgMatch[1];
        if (img.includes('blank.gif') || img.includes('loading')) {
          const dataSrcMatch = content.match(/data-src="([^"]+)"/);
          if (dataSrcMatch) img = dataSrcMatch[1];
        }
      }
      
      // Extract ingredients
      // Format is typically <p class="info">用料：...</p>
      let ingredients = '';
      const infoMatch = content.match(/<p class="info">([^<]+)<\/p>/);
      if (infoMatch) {
        ingredients = infoMatch[1].replace('用料：', '').trim();
      }
      
      if (title && img && !img.includes('blank.gif')) {
        recipes.push({
          title,
          img,
          link,
          ingredients
        });
      }
    }
    
    // Now fetch details for each recipe
    console.log(`Found ${recipes.length} recipes. Fetching details...`);
    
    for (let i = 0; i < recipes.length; i++) {
        const recipe = recipes[i];
        console.log(`Fetching details for ${recipe.title} (${i+1}/${recipes.length})...`);
        try {
            const detailResponse = await fetch(recipe.link, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            });
            const detailHtml = await detailResponse.text();
            
            // Extract steps
            // <div class="nutr_tag">...</div> ... <h3>做法</h3> ... <ul class="clearfix"> ... <li> ... <p> ... </p> ... </li> ... </ul>
            // Or simpler: look for <div class="steps"> or similar container?
            // Usually Xiangha uses <div class="steps"><ul><li>...</li></ul></div> or similar.
            
            // Let's look for ordered steps. Often inside <ul class="clearfix"> or <ul>
            // Each step might be in <li> with text and maybe an image.
            
            // Common structure:
            // <h3>做法</h3>
            // <div ...>
            //   <ul>
            //     <li> ... <p>1. Step text</p> ... </li>
            //   </ul>
            // </div>
            
            // Let's try to capture the block after "做法"
            // <h3 id="caipu_steps">...</h3> ... <ul> ... </ul>
            
            // Simplified approach: find all <p> tags that look like steps or inside list items
            // Or look for specific class names if we knew them.
            // Based on common knowledge of Xiangha: <li id="step_1"> ... </li>
            
            const steps = [];
            // Match step items. Assuming <li>...<p>...</p>...</li> inside a steps container
            // Let's just grab all text inside <div class="steps"> or similar if we can find it.
            // Or look for "step_img" and "step_text" if they exist.
            
            // Fallback: capture all text in <p> tags that start with a number, or just all paragraphs in the steps area.
            
            // Let's try to find the "做法" section first
            const stepsSectionMatch = detailHtml.match(/<h3>做法<\/h3>([\s\S]*?)<div class="site_tit">/); 
            // The "site_tit" usually follows the steps, or "相关推荐" etc.
            // Or match until next h3
            
            if (stepsSectionMatch) {
                const stepsHtml = stepsSectionMatch[1];
                // Extract text from <p> or <div> tags
                // Often: <p class="text">1. xxxx</p> or just <p>
                const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/g;
                let pMatch;
                while ((pMatch = pRegex.exec(stepsHtml)) !== null) {
                    let stepText = pMatch[1].replace(/<[^>]+>/g, '').trim();
                    if (stepText) {
                        steps.push(stepText);
                    }
                }
            } else {
                 // Try finding any list items with text if explicit section not found
                 // console.log(`  No explicit steps section found for ${recipe.title}`);
            }
            
            recipe.steps = steps;
            
            // Delay to be nice to the server
            await new Promise(resolve => setTimeout(resolve, 500));
            
        } catch (err) {
            console.error(`  Error fetching details for ${recipe.title}:`, err.message);
        }
    }
    
    console.log(JSON.stringify(recipes, null, 2));

  } catch (error) {
    console.error('Error fetching data:', error.message);
  }
}

fetchHomeCooking();
