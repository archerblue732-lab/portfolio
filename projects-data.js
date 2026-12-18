// Original SVG artwork and its source. Variants are ordered light, then dark.
// airtable: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/airtable.svg
// claude: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/claude-icon.svg
// clickup: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/clickup-icon.svg
// constantcontact: https://static.ctctcdn.com/lp/images/standard/logos/logo-ctct-color.svg (standalone brand mark)
// drive: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/google-drive-2020.svg
// dutchie: https://seekvectors.com/storage/images/Dutchie.svg (standalone brand mark)
// facebook: https://svgl.app/library/facebook-icon.svg
// forms: https://upload.wikimedia.org/wikipedia/commons/e/e8/Google_Forms_icon_%282026%29.svg
// gemini: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/google-gemini-icon.svg
// gmail: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/google-gmail-2020.svg
// googlecloud: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/google-cloud.svg
// hubspot: https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/hubspot.svg
// instagram: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/instagram-icon.svg
// linkedin: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/linkedin-icon.svg
// make: https://www.make.com/make-app-icon.zip (App Icon/Make-Icon-Circle-Purple.svg)
// n8n: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/n8n-icon.svg
// openai: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/openai-icon.svg
// openai-dark: https://svgl.app/library/openai_dark.svg
// retell: https://cdn.prod.website-files.com/6accfd7aba005213b2e36049/6ace866e0603dfbf91f792a4_6a25e2c740b7d2894ddb6834_icon%2520dark%2520%281%29.svg
// retell-dark: https://cdn.prod.website-files.com/6accfd7aba005213b2e36049/6ace866e0603dfbf91f792b3_6a25e323da980e41c805af71_icon%2520white.svg
// sheets: https://svgl.app/library/google-sheets.svg
// slack: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/slack-icon.svg
// supabase: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/supabase-icon.svg
// whatsapp: https://raw.githubusercontent.com/gilbarbara/logos/main/logos/whatsapp-icon.svg
// zapier: https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/zapier.svg
export const TOOL_ICONS = {
  // HTTP and Parse JSON modules traced from the supplied Make scenario.
  "http-rest": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#007ee5\"/><g fill=\"none\" stroke=\"#fff\"><circle cx=\"32\" cy=\"32\" r=\"14.7\" stroke-width=\"2.1\"/><ellipse cx=\"32\" cy=\"32\" rx=\"9.7\" ry=\"14.7\" stroke-width=\"1.6\"/><path d=\"M32 17.3c-5 5.6-5 23.8 0 29.4 5-5.6 5-23.8 0-29.4Z\" stroke-width=\"1.25\"/><path d=\"M18 26.7h28M18 37.3h28\" stroke-width=\"2.4\"/></g></svg>"],
  "json": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#ac94ea\"/><g stroke=\"#fff\" stroke-width=\"2.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 24v-4a3 3 0 0 1 3-3h11l7 7v9M21 35v6a3 3 0 0 0 3 3h7\"/><path fill=\"#fff\" d=\"M35 17v7h7Z\"/><path d=\"M36 36a5.6 5.6 0 0 0 .9 9.9M40.5 35.6a5.6 5.6 0 0 1 3.3 9M41.2 41.8l1.9 3.4 3.5-.4\"/><g stroke-width=\"1.65\"><path d=\"M20 27v4.2c0 2.4-3 2.5-3 0M26 27.5c-3.5-2.2-5.3 1.6-2.1 2.5 3.5 1 1.5 4.7-2 2.4M34.7 33v-6l3.9 6v-6\"/><rect x=\"28.1\" y=\"26.9\" width=\"4.5\" height=\"6.2\" rx=\"2.2\"/></g></g></svg>"],
  // Original OData artwork: https://www.odata.org/assets/ODataLogo-96.png
  "odata": ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 97 96\"><image width=\"97\" height=\"96\" href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGEAAABgCAYAAAANWhwGAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAz5JREFUeNrsnTFv00AYhr9GlcrUspQJRAe2IlHBBAvpViY6wUh+Qv4B6Q4CfgGBjU5hY0tZYAKlUjs1QxBM7UKzdQK9mCITNYkTn+2z73mlTHbVz/fYd9/r++688OuZtczsqaGitFOjDYoXEICAgAAEBAQgoLgWE511re5PxMc9s7Of448vXTa7suFPvN/3HEF41PXnonY3J1+YAPgU7/MFuiPGBAQEICAgAAEBoZpm7cdHfyKeZNTOj/sUrzMI7+rluSI56jLFS3cEBAQEICAgAAEBoaw+4fGePxF3m5EXGCdN6my+9CfeBJ4lGYSr9/25KE1fTjvuU7x0R0BAQAACAgIQEBCqatYSVJF5I1XnlSlengQgICAAAQEBCAgIZfUJ91r+RHzQNhsOxh9fXjO72fAn3k8tRxDuerT1hczYJAgra37FmwAC3RFjAgICEBAQgICAUEqz9nnHn4hPB9OP+xSvMwgJDIc3kpErU7x0R0BAQAACmnlgTqPRnbiUvQwHtHymENToN7ajn7ZtW1q5+Dytuu93zI46wUNZdNr4d5pmt5vjGz4uLeTQr/7C7PBNlFYGCsMNBN3xW22z5evz/f36k+gnk5U2x1cswe2Bt96ILnpeAHFpRkzr46YtiSI7ikndz9ZrtxGpiwoMRC3VE6D+PAut3jLb7gBholTRkPUyVT0RPlV5eAfhQTtZBpRWyrQEHAgXZB95rRMW6ACehtpcd2eeUupa8UF6Ngh/3PDD/KOU+8asxbqiIiQIh+1k51Z+uVRRW+L7tBV/4RBWC2oMF268MhAuhfU6wX/HjIAQLoQE34fJRGenQPinaYVXWemkB4TCn4Si/q+XEDT9eLKff5QHbSD8py8577SogoCKzz3PDkGvD4bf8ouwZHWl+aWo3ZzepPbfV348mB+C6oVUppJ1WvqhgU+YKDVQVoO0AOzWp3+6Bcds0RbErkGcAzjuWShKB0F36tsNs6+vHJmy/eAApIcQH6j1ddh5nwrd/aq+E9DAAEjualGVxagRNQummqQk06CCppRXZiyQ/j9bCPHMqf+3cEvToZoVG52oFzBK5DOEMNrYAeT5fowJCAhAQEAAAnKi3wIMAPTLxrNh104jAAAAAElFTkSuQmCC\"/></svg>"],
  google: ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 118 120\" version=\"1.1\"><g id=\"Page-1\" stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\"><g id=\"Artboard-1\" transform=\"translate(-332.000000, -639.000000)\"><g id=\"google_buttn\" transform=\"translate(332.000000, 639.000000)\"><g id=\"logo_googleg_48dp\"><path d=\"M117.6,61.3636364 C117.6,57.1090909 117.218182,53.0181818 116.509091,49.0909091 L60,49.0909091 L60,72.3 L92.2909091,72.3 C90.9,79.8 86.6727273,86.1545455 80.3181818,90.4090909 L80.3181818,105.463636 L99.7090909,105.463636 C111.054545,95.0181818 117.6,79.6363636 117.6,61.3636364 L117.6,61.3636364 Z\" id=\"Shape\" fill=\"#4285F4\" /><path d=\"M60,120 C76.2,120 89.7818182,114.627273 99.7090909,105.463636 L80.3181818,90.4090909 C74.9454545,94.0090909 68.0727273,96.1363636 60,96.1363636 C44.3727273,96.1363636 31.1454545,85.5818182 26.4272727,71.4 L6.38181818,71.4 L6.38181818,86.9454545 C16.2545455,106.554545 36.5454545,120 60,120 L60,120 Z\" id=\"Shape\" fill=\"#34A853\" /><path d=\"M26.4272727,71.4 C25.2272727,67.8 24.5454545,63.9545455 24.5454545,60 C24.5454545,56.0454545 25.2272727,52.2 26.4272727,48.6 L26.4272727,33.0545455 L6.38181818,33.0545455 C2.31818182,41.1545455 0,50.3181818 0,60 C0,69.6818182 2.31818182,78.8454545 6.38181818,86.9454545 L26.4272727,71.4 L26.4272727,71.4 Z\" id=\"Shape\" fill=\"#FBBC05\" /><path d=\"M60,23.8636364 C68.8090909,23.8636364 76.7181818,26.8909091 82.9363636,32.8363636 L100.145455,15.6272727 C89.7545455,5.94545455 76.1727273,0 60,0 C36.5454545,0 16.2545455,13.4454545 6.38181818,33.0545455 L26.4272727,48.6 C31.1454545,34.4181818 44.3727273,23.8636364 60,23.8636364 L60,23.8636364 Z\" id=\"Shape\" fill=\"#EA4335\" /><path d=\"M0,0 L120,0 L120,120 L0,120 L0,0 Z\" id=\"Shape\" /></g></g></g></g></svg>"],
  shopify: ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 89 101\"><path fill=\"#95BF47\" d=\"M77.667 19.756c-.07-.505-.51-.785-.877-.816-.363-.03-7.482-.139-7.482-.139s-5.954-5.781-6.542-6.37c-.588-.588-1.736-.41-2.183-.277-.006.003-1.118.347-2.99.927a20.969 20.969 0 00-1.433-3.518c-2.12-4.045-5.224-6.184-8.974-6.19h-.014c-.261 0-.52.025-.78.047a11.451 11.451 0 00-.338-.39c-1.635-1.749-3.73-2.6-6.24-2.525-4.844.138-9.668 3.637-13.58 9.851-2.752 4.373-4.847 9.866-5.44 14.119l-9.539 2.954c-2.808.883-2.896.969-3.263 3.616-.271 2-7.618 58.807-7.618 58.807L61.94 100.5l26.683-6.633S77.737 20.26 77.667 19.756zM54.51 14.035l-4.778 1.479c-.036-2.453-.327-5.865-1.47-8.814 3.676.696 5.485 4.855 6.248 7.335zm-7.999 2.477l-10.279 3.183c.994-3.804 2.877-7.591 5.191-10.074.86-.924 2.064-1.953 3.49-2.541 1.34 2.796 1.632 6.755 1.598 9.432zm-6.6-12.784c1.138-.025 2.095.225 2.913.763-1.31.68-2.574 1.657-3.762 2.93-3.076 3.301-5.435 8.426-6.375 13.37-2.933.907-5.801 1.797-8.442 2.613 1.667-7.782 8.19-19.46 15.666-19.676z\" /><path fill=\"#5E8E3E\" d=\"M76.793 18.943c-.363-.03-7.482-.139-7.482-.139s-5.954-5.782-6.542-6.37c-.22-.219-.516-.333-.827-.38l.003 88.443 26.68-6.63S77.74 20.263 77.67 19.758c-.07-.504-.513-.785-.877-.815z\" /><path fill=\"#fff\" d=\"M47.152 32.662l-3.099 11.594s-3.456-1.573-7.554-1.315c-6.01.38-6.073 4.17-6.012 5.121.327 5.186 13.969 6.318 14.734 18.463.602 9.555-5.068 16.092-13.239 16.608-9.807.618-15.206-5.166-15.206-5.166l2.078-8.84s5.435 4.101 9.785 3.827c2.841-.18 3.856-2.492 3.754-4.126-.428-6.764-11.536-6.364-12.238-17.478-.59-9.352 5.552-18.83 19.104-19.684 5.221-.336 7.893.996 7.893.996z\" /></svg>"],
  "airtable": [
    "<svg width=\"256px\" height=\"215px\" viewBox=\"0 0 256 215\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n\t<g>\r\n\t\t<path d=\"M114.25873,2.70101695 L18.8604023,42.1756384 C13.5552723,44.3711638 13.6102328,51.9065311 18.9486282,54.0225085 L114.746142,92.0117514 C123.163769,95.3498757 132.537419,95.3498757 140.9536,92.0117514 L236.75256,54.0225085 C242.08951,51.9065311 242.145916,44.3711638 236.83934,42.1756384 L141.442459,2.70101695 C132.738459,-0.900338983 122.961284,-0.900338983 114.25873,2.70101695\" fill=\"#FFBF00\"></path>\r\n\t\t<path d=\"M136.349071,112.756863 L136.349071,207.659101 C136.349071,212.173089 140.900664,215.263892 145.096461,213.600615 L251.844122,172.166219 C254.281184,171.200072 255.879376,168.845451 255.879376,166.224705 L255.879376,71.3224678 C255.879376,66.8084791 251.327783,63.7176768 247.131986,65.3809537 L140.384325,106.815349 C137.94871,107.781496 136.349071,110.136118 136.349071,112.756863\" fill=\"#26B5F8\"></path>\r\n\t\t<path d=\"M111.422771,117.65355 L79.742409,132.949912 L76.5257763,134.504714 L9.65047684,166.548104 C5.4112904,168.593211 0.000578531073,165.503855 0.000578531073,160.794612 L0.000578531073,71.7210757 C0.000578531073,70.0173017 0.874160452,68.5463864 2.04568588,67.4384994 C2.53454463,66.9481944 3.08848814,66.5446689 3.66412655,66.2250305 C5.26231864,65.2661153 7.54173107,65.0101153 9.47981017,65.7766689 L110.890522,105.957098 C116.045234,108.002206 116.450206,115.225166 111.422771,117.65355\" fill=\"#ED3049\"></path>\r\n\t\t<path d=\"M111.422771,117.65355 L79.742409,132.949912 L2.04568588,67.4384994 C2.53454463,66.9481944 3.08848814,66.5446689 3.66412655,66.2250305 C5.26231864,65.2661153 7.54173107,65.0101153 9.47981017,65.7766689 L110.890522,105.957098 C116.045234,108.002206 116.450206,115.225166 111.422771,117.65355\" fill-opacity=\"0.25\" fill=\"#000000\"></path>\r\n\t</g>\r\n</svg>"
  ],
  "claude": [
    "<svg width=\"256px\" height=\"257px\" viewBox=\"0 0 256 257\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>Claude</title>\r\n    <g>\r\n        <path d=\"M50.2278481,170.321013 L100.585316,142.063797 L101.427848,139.601013 L100.585316,138.24 L98.1225316,138.24 L89.6972152,137.721519 L60.921519,136.943797 L35.9696203,135.906835 L11.795443,134.610633 L5.70329114,133.31443 L0,125.796456 L0.583291139,122.037468 L5.70329114,118.602532 L13.0268354,119.250633 L29.2293671,120.352405 L53.5331646,122.037468 L71.161519,123.07443 L97.28,125.796456 L101.427848,125.796456 L102.011139,124.111392 L100.585316,123.07443 L99.4835443,122.037468 L74.3372152,104.992405 L47.116962,86.9751899 L32.8587342,76.6055696 L25.1463291,71.3559494 L21.2577215,66.4303797 L19.5726582,55.6718987 L26.5721519,47.9594937 L35.9696203,48.6075949 L38.3675949,49.2556962 L47.8946835,56.5792405 L68.2450633,72.3281013 L94.8172152,91.9007595 L98.7058228,95.1412658 L100.261266,94.0394937 L100.455696,93.2617722 L98.7058228,90.3453165 L84.2531646,64.2268354 L68.8283544,37.6546835 L61.958481,26.636962 L60.1437975,20.0263291 C59.4956962,17.3043038 59.0420253,15.0359494 59.0420253,12.2491139 L67.0136709,1.42582278 L71.4207595,-1.42108547e-14 L82.0496203,1.42582278 L86.521519,5.31443038 L93.1321519,20.4151899 L103.825823,44.2005063 L120.417215,76.5407595 L125.277975,86.1326582 L127.87038,95.0116456 L128.842532,97.7336709 L130.527595,97.7336709 L130.527595,96.1782278 L131.888608,77.9665823 L134.416203,55.6070886 L136.878987,26.8313924 L137.721519,18.7301266 L141.739747,9.00860759 L149.711392,3.75898734 L155.933165,6.74025316 L161.053165,14.0637975 L160.340253,18.7949367 L157.294177,38.5620253 L151.331646,69.5412658 L147.443038,90.2805063 L149.711392,90.2805063 L152.303797,87.6881013 L162.803038,73.7539241 L180.431392,51.718481 L188.208608,42.9691139 L197.282025,33.3124051 L203.114937,28.7108861 L214.132658,28.7108861 L222.233924,40.7655696 L218.604557,53.2091139 L207.262785,67.596962 L197.865316,79.7812658 L184.38481,97.9281013 L175.959494,112.44557 L176.737215,113.612152 L178.746329,113.417722 L209.207089,106.936709 L225.668861,103.955443 L245.306329,100.585316 L254.185316,104.733165 L255.157468,108.945823 L251.657722,117.56557 L230.659241,122.75038 L206.031392,127.675949 L169.348861,136.360506 L168.89519,136.684557 L169.413671,137.332658 L185.940253,138.888101 L193.004557,139.276962 L210.308861,139.276962 L242.519494,141.674937 L250.94481,147.248608 L256,154.053671 L255.157468,159.238481 L242.195443,165.849114 L224.696709,161.701266 L183.866329,151.979747 L169.867342,148.48 L167.923038,148.48 L167.923038,149.646582 L179.588861,161.053165 L200.976203,180.366582 L227.742785,205.253671 L229.103797,211.410633 L225.668861,216.271392 L222.039494,215.752911 L198.513418,198.059747 L189.44,190.088101 L168.89519,172.783797 L167.534177,172.783797 L167.534177,174.598481 L172.265316,181.533165 L197.282025,219.123038 L198.578228,230.659241 L196.763544,234.418228 L190.282532,236.686582 L183.153418,235.39038 L168.506329,214.84557 L153.40557,191.708354 L141.221266,170.969114 L139.730633,171.811646 L132.536709,249.259747 L129.166582,253.213165 L121.389367,256.19443 L114.908354,251.268861 L111.473418,243.297215 L114.908354,227.548354 L119.056203,207.003544 L122.426329,190.671392 L125.472405,170.385823 L127.287089,163.64557 L127.157468,163.191899 L125.666835,163.386329 L110.371646,184.38481 L87.1048101,215.817722 L68.6987342,235.52 L64.2916456,237.269873 L56.6440506,233.316456 L57.356962,226.252152 L61.6344304,219.96557 L87.1048101,187.560506 L102.46481,167.469367 L112.380759,155.868354 L112.315949,154.183291 L111.732658,154.183291 L44.0708861,198.124557 L32.0162025,199.68 L26.8313924,194.819241 L27.4794937,186.847595 L29.9422785,184.25519 L50.2926582,170.256203 L50.2278481,170.321013 Z\" fill=\"#D97757\"></path>\r\n    </g>\r\n</svg>"
  ],
  "clickup": [
    "<svg width=\"256px\" height=\"311px\" viewBox=\"0 0 256 311\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>ClickUp</title>\r\n    <defs>\r\n        <linearGradient x1=\"5.68692603e-15%\" y1=\"118.010489%\" x2=\"100%\" y2=\"118.010489%\" id=\"linearGradient-1\">\r\n            <stop stop-color=\"#7612FA\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#40DDFF\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n        <linearGradient x1=\"2.22574778e-15%\" y1=\"118.009906%\" x2=\"100%\" y2=\"118.009906%\" id=\"linearGradient-2\">\r\n            <stop stop-color=\"#FA12E3\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#FFD700\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n    </defs>\r\n    <g>\r\n        <path d=\"M0,238.388403 L47.2398261,201.835473 C72.33792,234.921611 99.003528,250.172215 128.684343,250.172215 C158.20698,250.172215 184.118582,235.101917 208.085338,202.275583 L256,237.947473 C221.418142,285.282697 178.443862,310.292769 128.684343,310.292769 C79.0835746,310.292769 35.6927884,285.443333 0,238.388403 L0,238.388403 Z\" fill=\"url(#linearGradient-1)\"></path>\r\n        <polygon fill=\"url(#linearGradient-2)\" points=\"128.533542 79.5196995 44.4498377 152.707024 5.58259945 107.175679 128.712208 0 250.868657 107.255177 211.823408 152.626706\"></polygon>\r\n    </g>\r\n</svg>"
  ],
  "constantcontact": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 60 57\"><path fill=\"#FF9E1A\" fill-rule=\"evenodd\" d=\"M36.3,23.1c0.5,1.5,1.9,2.4,3.5,2.4c0.4,0,0.8-0.1,1.2-0.2c1.9-0.7,2.9-2.8,2.2-4.7c-1.2-3.3-3.7-5.9-7.2-7.5   c-1.8-0.8-4,0-4.9,1.8c-0.8,1.8,0,4,1.8,4.9C34.7,20.6,35.8,21.7,36.3,23.1z\"/><path fill=\"#FF9E1A\" fill-rule=\"evenodd\" d=\"M35.1,0.1c-2-0.4-3.9,0.9-4.3,2.9c-0.4,2,0.9,3.9,2.9,4.3C42,8.9,47.6,14.5,49,22.6c0.3,1.8,1.9,3,3.6,3   c0.2,0,0.4,0,0.6-0.1c2-0.4,3.3-2.3,3-4.2C54.3,10.3,46.4,2.3,35.1,0.1z\"/><path fill=\"#1856ED\" fill-rule=\"evenodd\" d=\"M25.8,36.7c-3.3,0-6.1-2.7-6.1-6.1c0-3.3,2.7-6.1,6.1-6.1c2,0,3.7-1.6,3.7-3.7s-1.6-3.7-3.7-3.7   c-7.4,0-13.4,6-13.4,13.4c0,7.4,6,13.4,13.4,13.4c7.4,0,13.4-6,13.4-13.4c0-2-1.6-3.7-3.7-3.7c-2,0-3.7,1.6-3.7,3.7   C31.9,34,29.1,36.7,25.8,36.7z\"/><path fill=\"#1856ED\" fill-rule=\"evenodd\" d=\"M47.9,27c-2,0-3.7,1.6-3.7,3.7c0,10.2-8.3,18.5-18.5,18.5c-10.2,0-18.5-8.3-18.5-18.5   c0-10.2,8.3-18.5,18.5-18.5c2,0,3.7-1.6,3.7-3.7c0-2-1.6-3.7-3.7-3.7C11.6,4.8,0,16.4,0,30.6c0,14.2,11.6,25.8,25.8,25.8   s25.8-11.6,25.8-25.8C51.6,28.6,50,27,47.9,27z\"/></svg>"
  ],
  "drive": [
    "<svg width=\"256px\" height=\"229px\" viewBox=\"0 0 256 229\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <g>\r\n        <path d=\"M19.3542312,196.033928 L30.644172,215.534816 C32.9900287,219.64014 36.3622164,222.86588 40.3210929,225.211737 C51.6602421,210.818376 59.5534225,199.772864 64.000634,192.075201 C68.5137119,184.263529 74.0609657,172.045039 80.6423954,155.41973 C62.9064315,153.085282 49.4659974,151.918058 40.3210929,151.918058 C31.545465,151.918058 18.1051007,153.085282 0,155.41973 C0,159.964996 1.17298825,164.510261 3.51893479,168.615586 L19.3542312,196.033928 Z\" fill=\"#0066DA\"></path>\r\n        <path d=\"M215.681443,225.211737 C219.64032,222.86588 223.012507,219.64014 225.358364,215.534816 L230.050377,207.470615 L252.483511,168.615586 C254.829368,164.510261 256.002446,159.964996 256.002446,155.41973 C237.79254,153.085282 224.376613,151.918058 215.754667,151.918058 C206.488712,151.918058 193.072785,153.085282 175.506888,155.41973 C182.010479,172.136093 187.484394,184.354584 191.928633,192.075201 C196.412073,199.863919 204.329677,210.909431 215.681443,225.211737 Z\" fill=\"#EA4335\"></path>\r\n        <path d=\"M128.001268,73.3111515 C141.121182,57.4655263 150.162898,45.2470011 155.126415,36.6555757 C159.123121,29.7376196 163.521739,18.6920726 168.322271,3.51893479 C164.363395,1.1729583 159.818129,0 155.126415,0 L100.876121,0 C96.1841079,0 91.638842,1.31958557 87.6799655,3.51893479 C93.7861943,20.9210065 98.9675428,33.3058067 103.224011,40.6733354 C107.927832,48.8151881 116.186918,59.6944602 128.001268,73.3111515 Z\" fill=\"#00832D\"></path>\r\n        <path d=\"M175.360141,155.41973 L80.6420959,155.41973 L40.3210929,225.211737 C44.2799694,227.557893 48.8252352,228.730672 53.5172481,228.730672 L202.485288,228.730672 C207.177301,228.730672 211.722567,227.411146 215.681443,225.211737 L175.360141,155.41973 Z\" fill=\"#2684FC\"></path>\r\n        <path d=\"M128.001268,73.3111515 L87.680265,3.51893479 C83.7213885,5.86488134 80.3489013,9.09044179 78.0030446,13.1960654 L3.51893479,142.223575 C1.17298825,146.329198 0,150.874464 0,155.41973 L80.6423954,155.41973 L128.001268,73.3111515 Z\" fill=\"#00AC47\"></path>\r\n        <path d=\"M215.241501,77.7099697 L177.999492,13.1960654 C175.653635,9.09044179 172.281148,5.86488134 168.322271,3.51893479 L128.001268,73.3111515 L175.360141,155.41973 L255.855999,155.41973 C255.855999,150.874464 254.682921,146.329198 252.337064,142.223575 L215.241501,77.7099697 Z\" fill=\"#FFBA00\"></path>\r\n    </g>\r\n</svg>"
  ],
  "dutchie": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"64 207 136 138\"><path fill=\"#E30613\" fill-rule=\"evenodd\" d=\"M185.7,302.9c-6.6,3.6-13.6,6.2-20.9,8c-7.9,1.8-16.1,2.4-24.2,1.8c-13.6-1.2-26.8-7.4-35.9-17.7   c-1.1-1.2-2-2.8-3.8-3.2c-2.8-0.6-4.7,1.2-5.4,3.8c-6.7,25,16.1,48.7,41.1,46.6c11.2-0.7,22-4.2,31.4-10.2   c9.4-6,17.2-14.3,22.6-24.1c0.3-0.5,0.5-1.2,0.5-1.8c0-0.6-0.2-1.2-0.5-1.8c-0.5-0.8-1.2-1.4-2.2-1.7   C187.5,302.4,186.5,302.5,185.7,302.9z\"/><path fill=\"#E30613\" fill-rule=\"evenodd\" d=\"M129.5,216.4c6.4,3.9,12.2,8.7,17.4,14.1c5.5,6,10.1,12.7,13.6,20.1c5.8,12.4,7,26.9,2.6,40   c-0.5,1.6-1.4,3.1-0.9,4.8c0.8,2.7,3.4,3.4,6,2.8c24.9-6.7,34.1-38.3,19.8-58.9c-6.2-9.3-14.6-16.9-24.6-22.1   c-9.9-5.2-21-7.8-32.1-7.5c-0.6,0-1.3,0.2-1.8,0.5c-0.5,0.3-1,0.8-1.3,1.4c-0.5,0.8-0.6,1.8-0.4,2.7   C128.1,215.1,128.6,215.9,129.5,216.4z\"/><path fill=\"#E30613\" fill-rule=\"evenodd\" d=\"M135.4,256.9c-4.4-0.6-8.9,0.2-12.7,2.5c-3.8,2.3-6.7,5.8-8.2,10c-1.5,4.2-1.5,8.8,0,12.9   c1.5,4.2,4.4,7.7,8.2,10c3.8,2.3,8.3,3.2,12.7,2.5c4.4-0.7,8.4-2.8,11.4-6.1c3-3.3,4.7-7.5,5-12c0.2-4.4-1.1-8.8-3.7-12.4   c-1.5-2-3.4-3.8-5.6-5.1C140.3,258.1,137.9,257.3,135.4,256.9z\"/><path fill=\"#E30613\" fill-rule=\"evenodd\" d=\"M130,242.2c1.6-0.3,3.4-0.4,4.6-1.7c1.9-2.1,1.2-4.7-0.6-6.6c-18.2-18.3-50.2-10.4-60.9,12.3   c-5,10-7.3,21.1-6.8,32.3c0.5,11.2,3.8,22,9.5,31.6c0.3,0.5,0.8,1,1.3,1.3c0.6,0.3,1.2,0.5,1.8,0.5c0.9,0,1.9-0.4,2.5-1   c0.7-0.7,1.1-1.6,1.1-2.5c0.2-7.5,1.4-14.9,3.6-22.1c2.4-7.8,5.9-15.2,10.5-21.9C104.5,253.2,116.6,245,130,242.2z\"/></svg>"
  ],
  "facebook": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 666.667 666.667\"><defs><clipPath id=\"a\" clipPathUnits=\"userSpaceOnUse\"><path d=\"M0 700h700V0H0Z\"/></clipPath></defs><g clip-path=\"url(#a)\" transform=\"matrix(1.33333 0 0 -1.33333 -133.333 800)\"><path d=\"M0 0c0 138.071-111.929 250-250 250S-500 138.071-500 0c0-117.245 80.715-215.622 189.606-242.638v166.242h-51.552V0h51.552v32.919c0 85.092 38.508 124.532 122.048 124.532 15.838 0 43.167-3.105 54.347-6.211V81.986c-5.901.621-16.149.932-28.882.932-40.993 0-56.832-15.528-56.832-55.9V0h81.659l-14.028-76.396h-67.631v-171.773C-95.927-233.218 0-127.818 0 0\" style=\"fill:#0866ff;fill-opacity:1;fill-rule:nonzero;stroke:none\" transform=\"translate(600 350)\"/><path d=\"m0 0 14.029 76.396H-67.63v27.019c0 40.372 15.838 55.899 56.831 55.899 12.733 0 22.981-.31 28.882-.931v69.253c-11.18 3.106-38.509 6.212-54.347 6.212-83.539 0-122.048-39.441-122.048-124.533V76.396h-51.552V0h51.552v-166.242a250.559 250.559 0 0 1 60.394-7.362c10.254 0 20.358.632 30.288 1.831V0Z\" style=\"fill:#fff;fill-opacity:1;fill-rule:nonzero;stroke:none\" transform=\"translate(447.918 273.604)\"/></g></svg>"
  ],
  "forms": [
    "<svg xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:svg=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"789.4737\" fill=\"none\" viewBox=\"0 0 800 789.4737\">\r\n  <rect width=\"536.8421\" height=\"263.1579\" x=\"263.1579\" y=\"526.3158\" fill=\"#969dff\" rx=\"131.5789\"/>\r\n  <rect width=\"263.1579\" height=\"263.1579\" x=\"0\" y=\"526.3158\" fill=\"#b8c0ff\" rx=\"131.5789\"/>\r\n  <rect width=\"263.1579\" height=\"263.1579\" x=\"0\" y=\"263.1579\" fill=\"#5746e3\" rx=\"131.5789\"/>\r\n  <rect width=\"536.8421\" height=\"263.1579\" x=\"263.1579\" y=\"263.1579\" fill=\"#5746e3\" rx=\"131.5789\"/>\r\n  <mask id=\"a\" width=\"102\" height=\"50\" x=\"70\" y=\"21\" maskUnits=\"userSpaceOnUse\">\r\n    <rect width=\"102\" height=\"50\" x=\"70\" y=\"21\" fill=\"#fff\" rx=\"25\"/>\r\n  </mask>\r\n  <g mask=\"url(#a)\" transform=\"matrix(5.2631579,0,0,5.2631579,-105.26316,-110.52632)\">\r\n    <rect width=\"102\" height=\"50\" x=\"70\" y=\"21\" fill=\"#7372fe\" rx=\"25\"/>\r\n    <g filter=\"url(#b)\">\r\n      <circle cx=\"56\" cy=\"46\" r=\"36\" fill=\"#64afff\"/>\r\n    </g>\r\n  </g>\r\n  <rect width=\"263.1579\" height=\"263.1579\" x=\"0\" y=\"0\" fill=\"#7372fe\" rx=\"131.5789\"/>\r\n  <path stroke=\"#ffffff\" stroke-linecap=\"round\" stroke-width=\"63.6\" d=\"M394.7368 131.579h273.6843\"/>\r\n  <circle cx=\"131.5789\" cy=\"131.5789\" r=\"63.1579\" fill=\"#ffffff\"/>\r\n  <defs>\r\n    <filter id=\"b\" width=\"111.47\" height=\"111.47\" x=\".27\" y=\"-9.74\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\">\r\n      <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n      <feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\" mode=\"normal\"/>\r\n      <feGaussianBlur result=\"effect1_foregroundBlur_37586_9489\" stdDeviation=\"9.87\"/>\r\n    </filter>\r\n  </defs>\r\n</svg>"
  ],
  "gemini": [
    "<svg width=\"256px\" height=\"256px\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid\" viewBox=\"0 0 256 256\">\r\n    <title>Google Gemini</title>\r\n    <defs>\r\n        <filter id=\"filter0_f_10859_4895\" x=\"-19.8236\" y=\"13.1523\" width=\"39.2739\" height=\"43.2171\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"2.45965\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter1_f_10859_4895\" x=\"-15.001\" y=\"-40.257\" width=\"84.8677\" height=\"85.6878\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"11.8911\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter2_f_10859_4895\" x=\"-20.7758\" y=\"11.9273\" width=\"79.454\" height=\"90.9166\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"10.1086\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter3_f_10859_4895\" x=\"-20.7758\" y=\"11.9273\" width=\"79.454\" height=\"90.9166\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"10.1086\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter4_f_10859_4895\" x=\"-19.8449\" y=\"15.459\" width=\"79.7306\" height=\"81.5048\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"10.1086\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter5_f_10859_4895\" x=\"29.8324\" y=\"-11.5524\" width=\"75.1172\" height=\"73.7582\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"9.60613\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter6_f_10859_4895\" x=\"-38.5827\" y=\"-16.2526\" width=\"78.1352\" height=\"78.7578\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"8.70591\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter7_f_10859_4895\" x=\"8.1068\" y=\"-5.96578\" width=\"78.877\" height=\"77.5394\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"7.77473\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter8_f_10859_4895\" x=\"13.5873\" y=\"-18.4881\" width=\"56.2718\" height=\"51.8102\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"6.95694\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter9_f_10859_4895\" x=\"-15.5259\" y=\"-31.297\" width=\"70.8565\" height=\"69.3059\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"5.87598\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <filter id=\"filter10_f_10859_4895\" x=\"-14.1676\" y=\"20.9644\" width=\"55.5015\" height=\"51.5714\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\r\n          <feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\r\n          <feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\r\n          <feGaussianBlur stdDeviation=\"7.27253\" result=\"effect1_foregroundBlur_10859_4895\"/>\r\n        </filter>\r\n        <linearGradient id=\"paint0_linear_10859_4895\" x1=\"18.4474\" y1=\"43.4202\" x2=\"52.1528\" y2=\"15.0035\" gradientUnits=\"userSpaceOnUse\">\r\n          <stop stop-color=\"#4893FC\"/>\r\n          <stop offset=\"0.27\" stop-color=\"#4893FC\"/>\r\n          <stop offset=\"0.777\" stop-color=\"#969DFF\"/>\r\n          <stop offset=\"1\" stop-color=\"#BD99FE\"/>\r\n        </linearGradient>\r\n    </defs>\r\n    <g>\r\n        <path d=\"M 228.265 114.441 C 208.544 105.951 191.291 94.307 176.489 79.514 C 161.697 64.725 150.053 47.458 141.559 27.735 C 138.302 20.174 135.684 12.411 133.675 4.44 C 133.02 1.836 130.686 0 127.999 0 C 125.318 0 122.978 1.836 122.325 4.44 C 120.318 12.411 117.7 20.17 114.443 27.735 C 105.949 47.458 94.302 64.725 79.514 79.514 C 64.72 94.307 47.456 105.951 27.735 114.441 C 20.172 117.7 12.406 120.318 4.438 122.33 C 1.834 122.982 0 125.32 0 127.999 C 0 130.689 1.834 133.022 4.438 133.677 C 12.406 135.684 20.169 138.306 27.735 141.563 C 47.456 150.053 64.713 161.702 79.514 176.493 C 94.309 191.282 105.949 208.548 114.443 228.267 C 117.7 235.828 120.318 243.598 122.325 251.564 C 122.978 254.171 125.318 256 127.999 256 C 130.686 256 133.02 254.171 133.675 251.564 C 135.684 243.598 138.302 235.836 141.559 228.267 C 150.053 208.548 161.697 191.289 176.489 176.493 C 191.282 161.702 208.544 150.053 228.265 141.563 C 235.828 138.306 243.596 135.684 251.562 133.677 C 254.166 133.022 256 130.689 256 127.999 C 256 125.32 254.166 122.982 251.562 122.33 C 243.596 120.318 235.836 117.7 228.265 114.441 Z\" fill=\"white\" style=\"\"/>\r\n        <g filter=\"url(#filter0_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"14.4072\" cy=\"16.9504\" rx=\"14.4072\" ry=\"16.9504\" transform=\"matrix(0.942341 0.334654 -0.334652 0.942342 -8.09058 13.9664)\" fill=\"#FFE432\"/>\r\n        </g>\r\n        <g filter=\"url(#filter1_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"27.4329\" cy=\"2.5869\" rx=\"18.6516\" ry=\"19.0617\" fill=\"#FC413D\"/>\r\n        </g>\r\n        <g filter=\"url(#filter2_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"18.9512\" cy=\"57.3856\" rx=\"19.4934\" ry=\"25.2529\" transform=\"rotate(-2.79865 18.9512 57.3856)\" fill=\"#00B95C\"/>\r\n        </g>\r\n        <g filter=\"url(#filter3_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"18.9512\" cy=\"57.3856\" rx=\"19.4934\" ry=\"25.2529\" transform=\"rotate(-2.79865 18.9512 57.3856)\" fill=\"#00B95C\"/>\r\n        </g>\r\n        <g filter=\"url(#filter4_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"20.0204\" cy=\"56.2114\" rx=\"19.1065\" ry=\"21.0345\" transform=\"rotate(-31.3178 20.0204 56.2114)\" fill=\"#00B95C\"/>\r\n        </g>\r\n        <g filter=\"url(#filter5_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"67.391\" cy=\"25.3267\" rx=\"18.3463\" ry=\"17.6668\" fill=\"#3186FF\"/>\r\n        </g>\r\n        <g filter=\"url(#filter6_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"21.222\" cy=\"22.3842\" rx=\"21.222\" ry=\"22.3842\" transform=\"matrix(0.795985 0.605316 -0.605314 0.795987 -2.85815 -7.53723)\" fill=\"#FBBC04\"/>\r\n        </g>\r\n        <g filter=\"url(#filter7_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"24.4687\" cy=\"22.6039\" rx=\"24.4687\" ry=\"22.6039\" transform=\"matrix(0.824033 0.566542 -0.566539 0.824035 40.1882 0.315002)\" fill=\"#3186FF\"/>\r\n        </g>\r\n        <g filter=\"url(#filter8_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <path d=\"M54.9838 -2.33625C57.8168 1.51558 54.1765 9.00477 46.8529 14.3913C39.5293 19.7779 31.2957 21.022 28.4627 17.1702C25.6296 13.3184 29.27 5.82919 36.5935 0.442635C43.9171 -4.94392 52.1507 -6.18807 54.9838 -2.33625Z\" fill=\"#749BFF\"/>\r\n        </g>\r\n        <g filter=\"url(#filter9_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"19.9023\" cy=\"3.35597\" rx=\"27.9712\" ry=\"17.3877\" transform=\"rotate(-42.848 19.9023 3.35597)\" fill=\"#FC413D\"/>\r\n        </g>\r\n        <g filter=\"url(#filter10_f_10859_4895)\" transform=\"matrix(3.9436, 0, 0, 3.9436, -0.101332, -0.048709)\" mask=\"url(#mask0_10859_4895)\">\r\n          <ellipse cx=\"13.5831\" cy=\"46.7501\" rx=\"14.9887\" ry=\"8.71667\" transform=\"rotate(35.592 13.5831 46.7501)\" fill=\"#FFEE48\"/>\r\n        </g>\r\n        <mask id=\"mask0_10859_4895\" style=\"mask-type:alpha\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"65\" height=\"65\">\r\n          <path d=\"M32.4473 0C33.1278 0 33.7197 0.464783 33.8857 1.125C34.3947 3.14441 35.0586 5.11414 35.8848 7.03027C38.0369 12.0299 40.99 16.406 44.7393 20.1553C48.4903 23.9045 52.8647 26.8576 57.8643 29.0098C59.7821 29.8359 61.7502 30.4998 63.7695 31.0088C64.4297 31.1748 64.8944 31.7668 64.8945 32.4473C64.8945 33.1278 64.4298 33.7198 63.7695 33.8857C61.7502 34.3947 59.7803 35.0586 57.8643 35.8848C52.8646 38.037 48.4885 40.99 44.7393 44.7393C40.99 48.4904 38.037 52.8646 35.8848 57.8643C35.0586 59.7822 34.3947 61.7502 33.8857 63.7695C33.7198 64.4298 33.1278 64.8945 32.4473 64.8945C31.7668 64.8944 31.1748 64.4297 31.0088 63.7695C30.4998 61.7502 29.8359 59.7803 29.0098 57.8643C26.8576 52.8647 23.9063 48.4885 20.1553 44.7393C16.4041 40.99 12.0299 38.0369 7.03027 35.8848C5.1123 35.0586 3.14441 34.3947 1.125 33.8857C0.464783 33.7197 0 33.1278 0 32.4473C8.67651e-05 31.7668 0.464826 31.1748 1.125 31.0088C3.14442 30.4998 5.11413 29.836 7.03027 29.0098C12.03 26.8575 16.406 23.9046 20.1553 20.1553C23.9046 16.406 26.8575 12.03 29.0098 7.03027C29.836 5.11229 30.4998 3.14442 31.0088 1.125C31.1748 0.464826 31.7668 8.67651e-05 32.4473 0Z\" fill=\"black\"/>\r\n          <path d=\"M32.4473 0C33.1278 0 33.7197 0.464783 33.8857 1.125C34.3947 3.14441 35.0586 5.11414 35.8848 7.03027C38.0369 12.0299 40.99 16.406 44.7393 20.1553C48.4903 23.9045 52.8647 26.8576 57.8643 29.0098C59.7821 29.8359 61.7502 30.4998 63.7695 31.0088C64.4297 31.1748 64.8944 31.7668 64.8945 32.4473C64.8945 33.1278 64.4298 33.7198 63.7695 33.8857C61.7502 34.3947 59.7803 35.0586 57.8643 35.8848C52.8646 38.037 48.4885 40.99 44.7393 44.7393C40.99 48.4904 38.037 52.8646 35.8848 57.8643C35.0586 59.7822 34.3947 61.7502 33.8857 63.7695C33.7198 64.4298 33.1278 64.8945 32.4473 64.8945C31.7668 64.8944 31.1748 64.4297 31.0088 63.7695C30.4998 61.7502 29.8359 59.7803 29.0098 57.8643C26.8576 52.8647 23.9063 48.4885 20.1553 44.7393C16.4041 40.99 12.0299 38.0369 7.03027 35.8848C5.1123 35.0586 3.14441 34.3947 1.125 33.8857C0.464783 33.7197 0 33.1278 0 32.4473C8.67651e-05 31.7668 0.464826 31.1748 1.125 31.0088C3.14442 30.4998 5.11413 29.836 7.03027 29.0098C12.03 26.8575 16.406 23.9046 20.1553 20.1553C23.9046 16.406 26.8575 12.03 29.0098 7.03027C29.836 5.11229 30.4998 3.14442 31.0088 1.125C31.1748 0.464826 31.7668 8.67651e-05 32.4473 0Z\" fill=\"url(#paint0_linear_10859_4895)\"/>\r\n        </mask>\r\n    </g>\r\n</svg>"
  ],
  "gmail": [
    "<svg width=\"256px\" height=\"193px\" viewBox=\"0 0 256 193\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <g>\r\n        <path d=\"M58.1818182,192.049515 L58.1818182,93.1404244 L27.5066233,65.0770089 L0,49.5040608 L0,174.59497 C0,184.253152 7.82545455,192.049515 17.4545455,192.049515 L58.1818182,192.049515 Z\" fill=\"#4285F4\"></path>\r\n        <path d=\"M197.818182,192.049515 L238.545455,192.049515 C248.203636,192.049515 256,184.224061 256,174.59497 L256,49.5040608 L224.844415,67.3422767 L197.818182,93.1404244 L197.818182,192.049515 Z\" fill=\"#34A853\"></path>\r\n        <polygon fill=\"#EA4335\" points=\"58.1818182 93.1404244 54.0077618 54.4932827 58.1818182 17.5040608 128 69.8676972 197.818182 17.5040608 202.487488 52.4960089 197.818182 93.1404244 128 145.504061\"></polygon>\r\n        <path d=\"M197.818182,17.5040608 L197.818182,93.1404244 L256,49.5040608 L256,26.2313335 C256,4.64587897 231.36,-7.65957557 214.109091,5.28587897 L197.818182,17.5040608 Z\" fill=\"#FBBC04\"></path>\r\n        <path d=\"M0,49.5040608 L26.7588051,69.5731646 L58.1818182,93.1404244 L58.1818182,17.5040608 L41.8909091,5.28587897 C24.6109091,-7.65957557 0,4.64587897 0,26.2313335 L0,49.5040608 Z\" fill=\"#C5221F\"></path>\r\n    </g>\r\n</svg>"
  ],
  "googlecloud": [
    "<svg width=\"256px\" height=\"206px\" viewBox=\"0 0 256 206\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n\t\t<g>\r\n\t\t\t\t<path d=\"M170.2517,56.8186 L192.5047,34.5656 L193.9877,25.1956 C153.4367,-11.6774 88.9757,-7.4964 52.4207,33.9196 C42.2667,45.4226 34.7337,59.7636 30.7167,74.5726 L38.6867,73.4496 L83.1917,66.1106 L86.6277,62.5966 C106.4247,40.8546 139.8977,37.9296 162.7557,56.4286 L170.2517,56.8186 Z\" fill=\"#EA4335\"></path>\r\n\t\t\t\t<path d=\"M224.2048,73.9182 C219.0898,55.0822 208.5888,38.1492 193.9878,25.1962 L162.7558,56.4282 C175.9438,67.2042 183.4568,83.4382 183.1348,100.4652 L183.1348,106.0092 C198.4858,106.0092 210.9318,118.4542 210.9318,133.8052 C210.9318,149.1572 198.4858,161.2902 183.1348,161.2902 L127.4638,161.2902 L121.9978,167.2242 L121.9978,200.5642 L127.4638,205.7952 L183.1348,205.7952 C223.0648,206.1062 255.6868,174.3012 255.9978,134.3712 C256.1858,110.1682 244.2528,87.4782 224.2048,73.9182\" fill=\"#4285F4\"></path>\r\n\t\t\t\t<path d=\"M71.8704,205.7957 L127.4634,205.7957 L127.4634,161.2897 L71.8704,161.2897 C67.9094,161.2887 64.0734,160.4377 60.4714,158.7917 L52.5844,161.2117 L30.1754,183.4647 L28.2234,191.0387 C40.7904,200.5277 56.1234,205.8637 71.8704,205.7957\" fill=\"#34A853\"></path>\r\n\t\t\t\t<path d=\"M71.8704,61.4255 C31.9394,61.6635 -0.2366,94.2275 0.0014,134.1575 C0.1344,156.4555 10.5484,177.4455 28.2234,191.0385 L60.4714,158.7915 C46.4804,152.4705 40.2634,136.0055 46.5844,122.0155 C52.9044,108.0255 69.3704,101.8085 83.3594,108.1285 C89.5244,110.9135 94.4614,115.8515 97.2464,122.0155 L129.4944,89.7685 C115.7734,71.8315 94.4534,61.3445 71.8704,61.4255\" fill=\"#FBBC05\"></path>\r\n\t\t</g>\r\n</svg>"
  ],
  "hubspot": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#FF4800\" d=\"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z\"/></svg>"
  ],
  "instagram": [
    "<svg width=\"256px\" height=\"256px\" viewBox=\"0 0 256 256\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <g>\r\n        <path d=\"M127.999746,23.06353 C162.177385,23.06353 166.225393,23.1936027 179.722476,23.8094161 C192.20235,24.3789926 198.979853,26.4642218 203.490736,28.2166477 C209.464938,30.5386501 213.729395,33.3128586 218.208268,37.7917319 C222.687141,42.2706052 225.46135,46.5350617 227.782844,52.5092638 C229.535778,57.0201472 231.621007,63.7976504 232.190584,76.277016 C232.806397,89.7746075 232.93647,93.8226147 232.93647,128.000254 C232.93647,162.177893 232.806397,166.225901 232.190584,179.722984 C231.621007,192.202858 229.535778,198.980361 227.782844,203.491244 C225.46135,209.465446 222.687141,213.729903 218.208268,218.208776 C213.729395,222.687649 209.464938,225.461858 203.490736,227.783352 C198.979853,229.536286 192.20235,231.621516 179.722476,232.191092 C166.227425,232.806905 162.179418,232.936978 127.999746,232.936978 C93.8200742,232.936978 89.772067,232.806905 76.277016,232.191092 C63.7971424,231.621516 57.0196391,229.536286 52.5092638,227.783352 C46.5345536,225.461858 42.2700971,222.687649 37.7912238,218.208776 C33.3123505,213.729903 30.538142,209.465446 28.2166477,203.491244 C26.4637138,198.980361 24.3784845,192.202858 23.808908,179.723492 C23.1930946,166.225901 23.0630219,162.177893 23.0630219,128.000254 C23.0630219,93.8226147 23.1930946,89.7746075 23.808908,76.2775241 C24.3784845,63.7976504 26.4637138,57.0201472 28.2166477,52.5092638 C30.538142,46.5350617 33.3123505,42.2706052 37.7912238,37.7917319 C42.2700971,33.3128586 46.5345536,30.5386501 52.5092638,28.2166477 C57.0196391,26.4642218 63.7971424,24.3789926 76.2765079,23.8094161 C89.7740994,23.1936027 93.8221066,23.06353 127.999746,23.06353 M127.999746,0 C93.2367791,0 88.8783247,0.147348072 75.2257637,0.770274749 C61.601148,1.39218523 52.2968794,3.55566141 44.1546281,6.72008828 C35.7374966,9.99121548 28.5992446,14.3679613 21.4833489,21.483857 C14.3674532,28.5997527 9.99070739,35.7380046 6.71958019,44.1551362 C3.55515331,52.2973875 1.39167714,61.6016561 0.769766653,75.2262718 C0.146839975,88.8783247 0,93.2372872 0,128.000254 C0,162.763221 0.146839975,167.122183 0.769766653,180.774236 C1.39167714,194.398852 3.55515331,203.703121 6.71958019,211.845372 C9.99070739,220.261995 14.3674532,227.400755 21.4833489,234.516651 C28.5992446,241.632547 35.7374966,246.009293 44.1546281,249.28042 C52.2968794,252.444847 61.601148,254.608323 75.2257637,255.230233 C88.8783247,255.85316 93.2367791,256 127.999746,256 C162.762713,256 167.121675,255.85316 180.773728,255.230233 C194.398344,254.608323 203.702613,252.444847 211.844864,249.28042 C220.261995,246.009293 227.400247,241.632547 234.516143,234.516651 C241.632039,227.400755 246.008785,220.262503 249.279912,211.845372 C252.444339,203.703121 254.607815,194.398852 255.229725,180.774236 C255.852652,167.122183 256,162.763221 256,128.000254 C256,93.2372872 255.852652,88.8783247 255.229725,75.2262718 C254.607815,61.6016561 252.444339,52.2973875 249.279912,44.1551362 C246.008785,35.7380046 241.632039,28.5997527 234.516143,21.483857 C227.400247,14.3679613 220.261995,9.99121548 211.844864,6.72008828 C203.702613,3.55566141 194.398344,1.39218523 180.773728,0.770274749 C167.121675,0.147348072 162.762713,0 127.999746,0 Z M127.999746,62.2703115 C91.698262,62.2703115 62.2698034,91.69877 62.2698034,128.000254 C62.2698034,164.301738 91.698262,193.730197 127.999746,193.730197 C164.30123,193.730197 193.729689,164.301738 193.729689,128.000254 C193.729689,91.69877 164.30123,62.2703115 127.999746,62.2703115 Z M127.999746,170.667175 C104.435741,170.667175 85.3328252,151.564259 85.3328252,128.000254 C85.3328252,104.436249 104.435741,85.3333333 127.999746,85.3333333 C151.563751,85.3333333 170.666667,104.436249 170.666667,128.000254 C170.666667,151.564259 151.563751,170.667175 127.999746,170.667175 Z M211.686338,59.6734287 C211.686338,68.1566129 204.809755,75.0337031 196.326571,75.0337031 C187.843387,75.0337031 180.966297,68.1566129 180.966297,59.6734287 C180.966297,51.1902445 187.843387,44.3136624 196.326571,44.3136624 C204.809755,44.3136624 211.686338,51.1902445 211.686338,59.6734287 Z\" fill=\"#0A0A08\"></path>\r\n    </g>\r\n</svg>"
  ],
  "linkedin": [
    "<svg width=\"256px\" height=\"256px\" viewBox=\"0 0 256 256\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <g>\r\n        <path d=\"M218.123122,218.127392 L180.191928,218.127392 L180.191928,158.724263 C180.191928,144.559023 179.939053,126.323993 160.463756,126.323993 C140.707926,126.323993 137.685284,141.757585 137.685284,157.692986 L137.685284,218.123441 L99.7540894,218.123441 L99.7540894,95.9665207 L136.168036,95.9665207 L136.168036,112.660562 L136.677736,112.660562 C144.102746,99.9650027 157.908637,92.3824528 172.605689,92.9280076 C211.050535,92.9280076 218.138927,118.216023 218.138927,151.114151 L218.123122,218.127392 Z M56.9550587,79.2685282 C44.7981969,79.2707099 34.9413443,69.4171797 34.9391618,57.260052 C34.93698,45.1029244 44.7902948,35.2458562 56.9471566,35.2436736 C69.1040185,35.2414916 78.9608713,45.0950217 78.963054,57.2521493 C78.9641017,63.090208 76.6459976,68.6895714 72.5186979,72.8184433 C68.3913982,76.9473153 62.7929898,79.26748 56.9550587,79.2685282 M75.9206558,218.127392 L37.94995,218.127392 L37.94995,95.9665207 L75.9206558,95.9665207 L75.9206558,218.127392 Z M237.033403,0.0182577091 L18.8895249,0.0182577091 C8.57959469,-0.0980923971 0.124827038,8.16056231 -0.001,18.4706066 L-0.001,237.524091 C0.120519052,247.839103 8.57460631,256.105934 18.8895249,255.9977 L237.033403,255.9977 C247.368728,256.125818 255.855922,247.859464 255.999,237.524091 L255.999,18.4548016 C255.851624,8.12438979 247.363742,-0.133792868 237.033403,0.000790807055\" fill=\"#0A66C2\"></path>\r\n    </g>\r\n</svg>"
  ],
  "make": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\">\r\n  <defs>\r\n    <clipPath id=\"clip-Make-Icon-Circle-Purple\">\r\n      <rect width=\"512\" height=\"512\"/>\r\n    </clipPath>\r\n  </defs>\r\n  <g id=\"Make-Icon-Circle-Purple\" clip-path=\"url(#clip-Make-Icon-Circle-Purple)\">\r\n    <circle id=\"Ellipse_5682\" data-name=\"Ellipse 5682\" cx=\"256\" cy=\"256\" r=\"256\" fill=\"#8200fa\"/>\r\n    <g id=\"Logo_Dominos\" data-name=\"Logo Dominos\" transform=\"translate(90 150)\">\r\n      <path id=\"Path_203368\" data-name=\"Path 203368\" d=\"M1517.861,1588.687l43.727-185.587a6.7,6.7,0,0,1,8.083-5.038l52.083,12.71A6.832,6.832,0,0,1,1626.7,1419l-43.727,185.587a6.7,6.7,0,0,1-8.083,5.038l-52.083-12.71A6.854,6.854,0,0,1,1517.861,1588.687Zm122.055,19.758H1693.5a6.756,6.756,0,0,0,6.7-6.817V1410.772a6.756,6.756,0,0,0-6.7-6.818h-53.581a6.756,6.756,0,0,0-6.7,6.818v190.856A6.756,6.756,0,0,0,1639.917,1608.446Zm-232.191-27.176,48.155,23.917a6.632,6.632,0,0,0,8.946-3.143l82.233-171.514a6.859,6.859,0,0,0-3.088-9.1l-48.155-23.918a6.632,6.632,0,0,0-8.945,3.142l-82.21,171.491A6.877,6.877,0,0,0,1407.725,1581.27Z\" transform=\"translate(-1403.973 -1396.819)\" fill=\"#fff\"/>\r\n    </g>\r\n  </g>\r\n</svg>"
  ],
  "n8n": [
    "<svg width=\"256px\" height=\"135px\" viewBox=\"0 0 256 135\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>n8n</title>\r\n    <g>\r\n        <path d=\"M229.052632,53.8947368 C216.496,53.8947368 205.946105,45.3067789 202.954105,33.6842105 L172.068211,33.6842105 C165.482105,33.6842105 159.861053,38.4459789 158.778105,44.9428211 L157.670737,51.5880421 C156.618947,57.8973474 153.427368,63.3884632 148.913684,67.3684211 C153.427368,71.3483789 156.618947,76.8394947 157.670737,83.1488 L158.778105,89.7936842 C159.861053,96.2905263 165.482105,101.052632 172.068211,101.052632 L176.006737,101.052632 C178.998737,89.4298947 189.548632,80.8421053 202.105263,80.8421053 C216.987789,80.8421053 229.052632,92.9069474 229.052632,107.789474 C229.052632,122.672 216.987789,134.736842 202.105263,134.736842 C189.548632,134.736842 178.997895,126.149053 176.006737,114.526316 L172.068211,114.526316 C158.895158,114.526316 147.653053,105.002947 145.487158,92.0092632 L144.379789,85.3642105 C143.296842,78.8670316 137.675789,74.1052632 131.089684,74.1052632 L120.414316,74.1052632 C117.423158,85.728 106.872421,94.3157895 94.3157895,94.3157895 C81.7594105,94.3157895 71.2088421,85.728 68.2173474,74.1052632 L53.0458105,74.1052632 C50.0543158,85.728 39.5037474,94.3157895 26.9473684,94.3157895 C12.0647579,94.3157895 0,82.2510316 0,67.3684211 C0,52.4858105 12.0647579,40.4210526 26.9473684,40.4210526 C39.5037474,40.4210526 50.0543158,49.0090105 53.0458105,60.6315789 L68.2173474,60.6315789 C71.2088421,49.0090105 81.7594105,40.4210526 94.3157895,40.4210526 C106.872421,40.4210526 117.423158,49.0090105 120.414316,60.6315789 L131.089684,60.6315789 C137.675789,60.6315789 143.296842,55.8698105 144.379789,49.3729684 L145.487158,42.7277474 C147.653053,29.7340632 158.895158,20.2105263 172.068211,20.2105263 L202.954105,20.2105263 C205.945263,8.58795789 216.496,0 229.052632,0 C243.935158,0 256,12.0647579 256,26.9473684 C256,41.8299789 243.935158,53.8947368 229.052632,53.8947368 Z M229.052632,40.4210526 C236.494316,40.4210526 242.526316,34.3887158 242.526316,26.9473684 C242.526316,19.5060211 236.494316,13.4736842 229.052632,13.4736842 C221.610947,13.4736842 215.578947,19.5060211 215.578947,26.9473684 C215.578947,34.3887158 221.610947,40.4210526 229.052632,40.4210526 Z M26.9473684,80.8421053 C34.3887158,80.8421053 40.4210526,74.8097684 40.4210526,67.3684211 C40.4210526,59.9270737 34.3887158,53.8947368 26.9473684,53.8947368 C19.5060211,53.8947368 13.4736842,59.9270737 13.4736842,67.3684211 C13.4736842,74.8097684 19.5060211,80.8421053 26.9473684,80.8421053 Z M107.789474,67.3684211 C107.789474,74.8097684 101.757474,80.8421053 94.3157895,80.8421053 C86.8741053,80.8421053 80.8421053,74.8097684 80.8421053,67.3684211 C80.8421053,59.9270737 86.8741053,53.8947368 94.3157895,53.8947368 C101.757474,53.8947368 107.789474,59.9270737 107.789474,67.3684211 Z M215.578947,107.789474 C215.578947,115.231158 209.546947,121.263158 202.105263,121.263158 C194.663579,121.263158 188.631579,115.231158 188.631579,107.789474 C188.631579,100.347789 194.663579,94.3157895 202.105263,94.3157895 C209.546947,94.3157895 215.578947,100.347789 215.578947,107.789474 Z\" fill=\"#EA4B71\"></path>\r\n    </g>\r\n</svg>"
  ],
  "openai": [
    "<svg width=\"256px\" height=\"260px\" viewBox=\"0 0 256 260\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>OpenAI</title>\r\n    <g>\r\n        <path d=\"M239.183914,106.202783 C245.054304,88.5242096 243.02228,69.1733805 233.607599,53.0998864 C219.451678,28.4588021 190.999703,15.7836129 163.213007,21.739505 C147.554077,4.32145883 123.794909,-3.42398554 100.87901,1.41873898 C77.9631105,6.26146349 59.3690093,22.9572536 52.0959621,45.2214219 C33.8436494,48.9644867 18.0901721,60.392749 8.86672513,76.5818033 C-5.443491,101.182962 -2.19544431,132.215255 16.8986662,153.320094 C11.0060865,170.990656 13.0197283,190.343991 22.4238231,206.422991 C36.5975553,231.072344 65.0680342,243.746566 92.8695738,237.783372 C105.235639,251.708249 123.001113,259.630942 141.623968,259.52692 C170.105359,259.552169 195.337611,241.165718 204.037777,214.045661 C222.28734,210.296356 238.038489,198.869783 247.267014,182.68528 C261.404453,158.127515 258.142494,127.262775 239.183914,106.202783 L239.183914,106.202783 Z M141.623968,242.541207 C130.255682,242.559177 119.243876,238.574642 110.519381,231.286197 L112.054146,230.416496 L163.724595,200.590881 C166.340648,199.056444 167.954321,196.256818 167.970781,193.224005 L167.970781,120.373788 L189.815614,133.010026 C190.034132,133.121423 190.186235,133.330564 190.224885,133.572774 L190.224885,193.940229 C190.168603,220.758427 168.442166,242.484864 141.623968,242.541207 Z M37.1575749,197.93062 C31.456498,188.086359 29.4094818,176.546984 31.3766237,165.342426 L32.9113895,166.263285 L84.6329973,196.088901 C87.2389349,197.618207 90.4682717,197.618207 93.0742093,196.088901 L156.255402,159.663793 L156.255402,184.885111 C156.243557,185.149771 156.111725,185.394602 155.89729,185.550176 L103.561776,215.733903 C80.3054953,229.131632 50.5924954,221.165435 37.1575749,197.93062 Z M23.5493181,85.3811273 C29.2899861,75.4733097 38.3511911,67.9162648 49.1287482,64.0478825 L49.1287482,125.438515 C49.0891492,128.459425 50.6965386,131.262556 53.3237748,132.754232 L116.198014,169.025864 L94.3531808,181.662102 C94.1132325,181.789434 93.8257461,181.789434 93.5857979,181.662102 L41.3526015,151.529534 C18.1419426,138.076098 10.1817681,108.385562 23.5493181,85.125333 L23.5493181,85.3811273 Z M203.0146,127.075598 L139.935725,90.4458545 L161.7294,77.8607748 C161.969348,77.7334434 162.256834,77.7334434 162.496783,77.8607748 L214.729979,108.044502 C231.032329,117.451747 240.437294,135.426109 238.871504,154.182739 C237.305714,172.939368 225.050719,189.105572 207.414262,195.67963 L207.414262,134.288998 C207.322521,131.276867 205.650697,128.535853 203.0146,127.075598 Z M224.757116,94.3850867 L223.22235,93.4642272 L171.60306,63.3828173 C168.981293,61.8443751 165.732456,61.8443751 163.110689,63.3828173 L99.9806554,99.8079259 L99.9806554,74.5866077 C99.9533004,74.3254088 100.071095,74.0701869 100.287609,73.9215426 L152.520805,43.7889738 C168.863098,34.3743518 189.174256,35.2529043 204.642579,46.0434841 C220.110903,56.8340638 227.949269,75.5923959 224.757116,94.1804513 L224.757116,94.3850867 Z M88.0606409,139.097931 L66.2158076,126.512851 C65.9950399,126.379091 65.8450965,126.154176 65.8065367,125.898945 L65.8065367,65.684966 C65.8314495,46.8285367 76.7500605,29.6846032 93.8270852,21.6883055 C110.90411,13.6920079 131.063833,16.2835462 145.5632,28.338998 L144.028434,29.2086986 L92.3579852,59.0343142 C89.7419327,60.5687513 88.1282597,63.3683767 88.1117998,66.4011901 L88.0606409,139.097931 Z M99.9294965,113.5185 L128.06687,97.3011417 L156.255402,113.5185 L156.255402,145.953218 L128.169187,162.170577 L99.9806554,145.953218 L99.9294965,113.5185 Z\" fill=\"#000000\"></path>\r\n    </g>\r\n</svg>",
    "<svg width=\"611\" height=\"611\" viewBox=\"0 0 611 611\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M252.794 108.802C289.191 99.0484 326.265 110.305 351.148 135.135C385.113 126.072 422.85 134.862 449.492 161.505C476.136 188.149 484.925 225.888 475.862 259.85V259.854C500.696 284.735 511.95 321.81 502.198 358.207C492.447 394.602 464.161 421.084 430.215 430.217C421.083 464.162 394.603 492.448 358.206 502.199C321.812 511.951 284.734 500.693 259.852 475.864C225.887 484.927 188.15 476.137 161.507 449.495C134.864 422.851 126.073 385.111 135.136 351.149C110.304 326.266 99.0496 289.192 108.801 252.795C118.552 216.4 146.84 189.918 180.784 180.785C189.917 146.841 216.396 118.553 252.794 108.802ZM374.292 407.145C374.292 411.271 372.092 415.086 368.517 417.148L283.723 466.102C302.487 480.585 327.555 486.459 352.217 479.852C386.997 470.532 410.068 439.312 410.555 405.006V317.717C410.555 315.08 409.125 312.621 406.843 311.303L374.292 292.509V407.145ZM251.868 415.897C248.296 417.959 243.893 417.959 240.317 415.897L155.526 366.942C152.366 390.436 159.811 415.08 177.866 433.136H177.863C203.325 458.594 241.896 462.962 271.85 446.232L347.449 402.586C349.735 401.268 351.148 398.8 351.148 396.163V358.579L251.868 415.897ZM368.602 220.628C366.319 219.309 363.474 219.318 361.191 220.637L328.641 239.431L427.921 296.749C431.496 298.811 433.697 302.627 433.697 306.752V404.661C455.622 395.654 473.244 376.881 479.851 352.218C489.169 317.442 473.668 281.85 444.201 264.274L368.602 220.628ZM177.303 206.34C155.377 215.348 137.756 234.122 131.148 258.783C121.832 293.561 137.331 329.153 166.799 346.727L242.398 390.373C244.68 391.692 247.525 391.684 249.807 390.366L282.357 371.572L183.078 314.253C179.504 312.189 177.303 308.375 177.303 304.251V206.34ZM259.849 279.145V331.858L305.5 358.213L351.15 331.858V279.145L305.5 252.789L259.849 279.145ZM327.276 144.9C308.512 130.418 283.445 124.543 258.782 131.15C224.002 140.471 200.931 171.691 200.445 205.995V293.286C200.445 295.923 201.875 298.381 204.158 299.7L236.707 318.493V203.856C236.707 199.731 238.909 195.916 242.483 193.853L327.276 144.9ZM433.137 177.867C407.675 152.407 369.103 148.038 339.149 164.769L263.55 208.415C261.265 209.734 259.852 212.202 259.852 214.838V252.423L359.132 195.105C362.703 193.041 367.108 193.041 370.682 195.105L455.473 244.06C458.635 220.567 451.189 195.922 433.135 177.867H433.137Z\" fill=\"white\"/>\r\n</svg>"
  ],
  "retell": [
    "<svg width=\"346\" height=\"346\" viewBox=\"0 0 346 346\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\r\n<path d=\"M135.308 314.007C149.863 314.007 161.662 302.207 161.662 287.652C161.662 273.097 149.863 261.298 135.308 261.298C120.752 261.298 108.953 273.097 108.953 287.652C108.953 302.207 120.752 314.007 135.308 314.007Z\" fill=\"#00122E\"/>\r\n<path d=\"M210.706 314.007C225.261 314.007 237.061 302.207 237.061 287.652C237.061 273.097 225.261 261.298 210.706 261.298C196.151 261.298 184.352 273.097 184.352 287.652C184.352 302.207 196.151 314.007 210.706 314.007Z\" fill=\"#00122E\"/>\r\n<path d=\"M135.308 84.7086C149.863 84.7086 161.662 72.9094 161.662 58.3543C161.662 43.7992 149.863 32 135.308 32C120.752 32 108.953 43.7992 108.953 58.3543C108.953 72.9094 120.752 84.7086 135.308 84.7086Z\" fill=\"#00122E\"/>\r\n<path d=\"M210.706 84.7086C225.261 84.7086 237.061 72.9094 237.061 58.3543C237.061 43.7992 225.261 32 210.706 32C196.151 32 184.352 43.7992 184.352 58.3543C184.352 72.9094 196.151 84.7086 210.706 84.7086Z\" fill=\"#00122E\"/>\r\n<path d=\"M58.3545 161.635C72.9097 161.635 84.709 149.836 84.709 135.281C84.709 120.726 72.9097 108.926 58.3545 108.926C43.7993 108.926 32 120.726 32 135.281C32 149.836 43.7993 161.635 58.3545 161.635Z\" fill=\"#00122E\"/>\r\n<path d=\"M58.3545 237.065C72.9097 237.065 84.709 225.265 84.709 210.71C84.709 196.155 72.9097 184.356 58.3545 184.356C43.7993 184.356 32 196.155 32 210.71C32 225.265 43.7993 237.065 58.3545 237.065Z\" fill=\"#00122E\"/>\r\n<path d=\"M287.647 161.635C302.203 161.635 314.002 149.836 314.002 135.281C314.002 120.726 302.203 108.926 287.647 108.926C273.092 108.926 261.293 120.726 261.293 135.281C261.293 149.836 273.092 161.635 287.647 161.635Z\" fill=\"#00122E\"/>\r\n<path d=\"M287.647 237.065C302.203 237.065 314.002 225.266 314.002 210.711C314.002 196.156 302.203 184.357 287.647 184.357C273.092 184.357 261.293 196.156 261.293 210.711C261.293 225.266 273.092 237.065 287.647 237.065Z\" fill=\"#00122E\"/>\r\n</svg>",
    "<svg width=\"346\" height=\"346\" viewBox=\"0 0 346 346\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\r\n<path d=\"M135.308 314.007C149.863 314.007 161.662 302.207 161.662 287.652C161.662 273.097 149.863 261.298 135.308 261.298C120.752 261.298 108.953 273.097 108.953 287.652C108.953 302.207 120.752 314.007 135.308 314.007Z\" fill=\"white\"/>\r\n<path d=\"M210.706 314.007C225.261 314.007 237.061 302.207 237.061 287.652C237.061 273.097 225.261 261.298 210.706 261.298C196.151 261.298 184.352 273.097 184.352 287.652C184.352 302.207 196.151 314.007 210.706 314.007Z\" fill=\"white\"/>\r\n<path d=\"M135.308 84.7086C149.863 84.7086 161.662 72.9094 161.662 58.3543C161.662 43.7992 149.863 32 135.308 32C120.752 32 108.953 43.7992 108.953 58.3543C108.953 72.9094 120.752 84.7086 135.308 84.7086Z\" fill=\"white\"/>\r\n<path d=\"M210.706 84.7086C225.261 84.7086 237.061 72.9094 237.061 58.3543C237.061 43.7992 225.261 32 210.706 32C196.151 32 184.352 43.7992 184.352 58.3543C184.352 72.9094 196.151 84.7086 210.706 84.7086Z\" fill=\"white\"/>\r\n<path d=\"M58.3545 161.635C72.9097 161.635 84.709 149.836 84.709 135.281C84.709 120.726 72.9097 108.926 58.3545 108.926C43.7993 108.926 32 120.726 32 135.281C32 149.836 43.7993 161.635 58.3545 161.635Z\" fill=\"white\"/>\r\n<path d=\"M58.3545 237.065C72.9097 237.065 84.709 225.265 84.709 210.71C84.709 196.155 72.9097 184.356 58.3545 184.356C43.7993 184.356 32 196.155 32 210.71C32 225.265 43.7993 237.065 58.3545 237.065Z\" fill=\"white\"/>\r\n<path d=\"M287.647 161.635C302.203 161.635 314.002 149.836 314.002 135.281C314.002 120.726 302.203 108.926 287.647 108.926C273.092 108.926 261.293 120.726 261.293 135.281C261.293 149.836 273.092 161.635 287.647 161.635Z\" fill=\"white\"/>\r\n<path d=\"M287.647 237.065C302.203 237.065 314.002 225.266 314.002 210.711C314.002 196.156 302.203 184.357 287.647 184.357C273.092 184.357 261.293 196.156 261.293 210.711C261.293 225.266 273.092 237.065 287.647 237.065Z\" fill=\"white\"/>\r\n</svg>"
  ],
  "sheets": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"192\" height=\"192\" fill=\"none\" viewBox=\"0 0 192 192\"><path fill=\"#009954\" d=\"M8 74.6c0-8.943 0-13.415 1.404-16.962a20 20 0 0 1 11.234-11.233C24.185 45 28.656 45 37.6 45h60.8c8.943 0 13.415 0 16.962 1.404a20 20 0 0 1 11.234 11.234C128 61.185 128 65.656 128 74.6v42.8c0 8.943 0 13.415-1.404 16.962a20 20 0 0 1-11.234 11.234C111.815 147 107.343 147 98.4 147H37.6c-8.943 0-13.415 0-16.963-1.404a20 20 0 0 1-11.233-11.234C8 130.815 8 126.343 8 117.4z\"/><mask id=\"gsheets-a\" width=\"160\" height=\"128\" x=\"24\" y=\"32\" maskUnits=\"userSpaceOnUse\" style=\"mask-type:alpha\"><rect width=\"160\" height=\"128\" x=\"24\" y=\"32\" fill=\"#0ebc5f\" rx=\"20\"/></mask><g mask=\"url(#gsheets-a)\"><path fill=\"#0ebc5f\" d=\"M24 32h160v128H24z\"/><g filter=\"url(#gsheets-b)\"><rect width=\"144\" height=\"102\" fill=\"url(#gsheets-c)\" rx=\"25.6\" transform=\"matrix(1 0 0 -1 8 147)\"/></g></g><path stroke=\"#fff\" stroke-linecap=\"round\" stroke-width=\"12\" d=\"M80 121h84m-20 19V76\"/><defs><linearGradient id=\"gsheets-c\" x1=\"122.24\" x2=\"20.76\" y1=\"43.31\" y2=\"43.31\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0ebc5f\"/><stop offset=\".95\" stop-color=\"#78c9ff\"/></linearGradient><filter id=\"gsheets-b\" width=\"168\" height=\"126\" x=\"-4\" y=\"33\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"blur\" stdDeviation=\"6\"/></filter></defs></svg>"
  ],
  "slack": [
    "<svg width=\"256px\" height=\"256px\" viewBox=\"0 0 256 256\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n\t\t<g>\r\n\t\t\t\t<path d=\"M53.8412698,161.320635 C53.8412698,176.152381 41.8539683,188.139683 27.0222222,188.139683 C12.1904762,188.139683 0.203174603,176.152381 0.203174603,161.320635 C0.203174603,146.488889 12.1904762,134.501587 27.0222222,134.501587 L53.8412698,134.501587 L53.8412698,161.320635 Z M67.2507937,161.320635 C67.2507937,146.488889 79.2380952,134.501587 94.0698413,134.501587 C108.901587,134.501587 120.888889,146.488889 120.888889,161.320635 L120.888889,228.368254 C120.888889,243.2 108.901587,255.187302 94.0698413,255.187302 C79.2380952,255.187302 67.2507937,243.2 67.2507937,228.368254 L67.2507937,161.320635 Z\" fill=\"#E01E5A\"></path>\r\n\t\t\t\t<path d=\"M94.0698413,53.6380952 C79.2380952,53.6380952 67.2507937,41.6507937 67.2507937,26.8190476 C67.2507937,11.9873016 79.2380952,-7.10542736e-15 94.0698413,-7.10542736e-15 C108.901587,-7.10542736e-15 120.888889,11.9873016 120.888889,26.8190476 L120.888889,53.6380952 L94.0698413,53.6380952 Z M94.0698413,67.2507937 C108.901587,67.2507937 120.888889,79.2380952 120.888889,94.0698413 C120.888889,108.901587 108.901587,120.888889 94.0698413,120.888889 L26.8190476,120.888889 C11.9873016,120.888889 0,108.901587 0,94.0698413 C0,79.2380952 11.9873016,67.2507937 26.8190476,67.2507937 L94.0698413,67.2507937 Z\" fill=\"#36C5F0\"></path>\r\n\t\t\t\t<path d=\"M201.549206,94.0698413 C201.549206,79.2380952 213.536508,67.2507937 228.368254,67.2507937 C243.2,67.2507937 255.187302,79.2380952 255.187302,94.0698413 C255.187302,108.901587 243.2,120.888889 228.368254,120.888889 L201.549206,120.888889 L201.549206,94.0698413 Z M188.139683,94.0698413 C188.139683,108.901587 176.152381,120.888889 161.320635,120.888889 C146.488889,120.888889 134.501587,108.901587 134.501587,94.0698413 L134.501587,26.8190476 C134.501587,11.9873016 146.488889,-1.42108547e-14 161.320635,-1.42108547e-14 C176.152381,-1.42108547e-14 188.139683,11.9873016 188.139683,26.8190476 L188.139683,94.0698413 Z\" fill=\"#2EB67D\"></path>\r\n\t\t\t\t<path d=\"M161.320635,201.549206 C176.152381,201.549206 188.139683,213.536508 188.139683,228.368254 C188.139683,243.2 176.152381,255.187302 161.320635,255.187302 C146.488889,255.187302 134.501587,243.2 134.501587,228.368254 L134.501587,201.549206 L161.320635,201.549206 Z M161.320635,188.139683 C146.488889,188.139683 134.501587,176.152381 134.501587,161.320635 C134.501587,146.488889 146.488889,134.501587 161.320635,134.501587 L228.571429,134.501587 C243.403175,134.501587 255.390476,146.488889 255.390476,161.320635 C255.390476,176.152381 243.403175,188.139683 228.571429,188.139683 L161.320635,188.139683 Z\" fill=\"#ECB22E\"></path>\r\n\t\t</g>\r\n</svg>"
  ],
  "supabase": [
    "<svg width=\"256px\" height=\"263px\" viewBox=\"0 0 256 263\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>supabase</title>\r\n    <defs>\r\n        <linearGradient x1=\"20.8617445%\" y1=\"20.6868812%\" x2=\"63.4256086%\" y2=\"44.0710077%\" id=\"supabase-linearGradient-1\">\r\n            <stop stop-color=\"#249361\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#3ECF8E\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n        <linearGradient x1=\"1.99116498%\" y1=\"-13.1584008%\" x2=\"21.4025077%\" y2=\"34.708062%\" id=\"supabase-linearGradient-2\">\r\n            <stop stop-color=\"#000000\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#000000\" stop-opacity=\"0\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n    </defs>\r\n    <g>\r\n\t\t\t\t<path d=\"M149.601512,258.578826 C142.884085,267.038157 129.263882,262.403261 129.102024,251.601817 L126.735244,93.6176533 L232.963622,93.6176533 C252.204429,93.6176533 262.935398,115.840956 250.971119,130.909887 L149.601512,258.578826 Z\" fill=\"url(#supabase-linearGradient-1)\"></path>\r\n\t\t\t\t<path d=\"M149.601512,258.578826 C142.884085,267.038157 129.263882,262.403261 129.102024,251.601817 L126.735244,93.6176533 L232.963622,93.6176533 C252.204429,93.6176533 262.935398,115.840956 250.971119,130.909887 L149.601512,258.578826 Z\" fill-opacity=\"0.2\" fill=\"url(#supabase-linearGradient-2)\"></path>\r\n\t\t\t\t<path d=\"M106.399023,4.36908575 C113.11645,-4.09118439 126.736889,0.544432392 126.898746,11.3460249 L127.935901,169.329953 L23.0369844,169.329953 C3.79559007,169.329953 -6.93568494,147.106651 5.02918175,132.037719 L106.399023,4.36908575 Z\" fill=\"#3ECF8E\"></path>\r\n\t\t</g>\r\n</svg>"
  ],
  "whatsapp": [
    "<svg width=\"256px\" height=\"258px\" viewBox=\"0 0 256 258\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid\">\r\n    <title>WhatsApp</title>\r\n    <defs>\r\n        <linearGradient x1=\"49.9999726%\" y1=\"100.000225%\" x2=\"49.9999726%\" y2=\"4.85578831e-05%\" id=\"whatsappLinearGradient-1\">\r\n            <stop stop-color=\"#1FAF38\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#60D669\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n        <linearGradient x1=\"50.0000414%\" y1=\"100.000108%\" x2=\"50.0000414%\" y2=\"-0.000129944756%\" id=\"whatsappLinearGradient-2\">\r\n            <stop stop-color=\"#F9F9F9\" offset=\"0%\"></stop>\r\n            <stop stop-color=\"#FFFFFF\" offset=\"100%\"></stop>\r\n        </linearGradient>\r\n    </defs>\r\n    <g>\r\n        <path d=\"M5.46329987,127.456258 C5.45681909,149.133181 11.1210232,170.299417 21.890788,188.954998 L21.890788,188.954998 L4.43285541,252.697385 L69.6645263,235.593304 C87.6357369,245.388359 107.871333,250.558727 128.464668,250.563912 L128.464668,250.563912 L128.519107,250.563912 C196.334018,250.563912 251.537325,195.380046 251.565851,127.55347 L251.565851,127.55347 C251.578802,94.6855323 238.790922,63.7799755 215.557316,40.5282231 L215.557316,40.5282231 C192.327598,17.2777669 161.43241,4.46655548 128.513922,4.45229776 L128.513922,4.45229776 C60.6912344,4.45229776 5.49181531,59.6322745 5.46329987,127.456258\" fill=\"url(#whatsappLinearGradient-1)\"></path>\r\n        <path d=\"M1.07062531,127.416078 C1.06284837,149.873286 6.93054909,171.796478 18.0839762,191.11958 L18.0839762,191.11958 L0,257.147091 L67.5712334,239.429927 C86.1892261,249.581425 107.15067,254.933255 128.481518,254.941032 L128.481518,254.941032 L128.535957,254.941032 C198.783754,254.941032 255.970181,197.772751 256,127.518474 L256,127.518474 C256.011658,93.4697375 242.763642,61.4533745 218.700495,37.3681934 L218.700495,37.3681934 C194.63346,13.2856047 162.632651,0.0142577221 128.535957,0 L128.535957,0 C58.2751986,0 1.09914076,57.1592078 1.07062531,127.416078 L1.07062531,127.416078 Z M41.3098055,187.792346 L38.7874848,183.787222 C28.1810358,166.922929 22.5829356,147.435216 22.5907045,127.423855 L22.5907045,127.423855 C22.6140434,69.0294095 70.1376234,21.5213834 128.576138,21.5213834 L128.576138,21.5213834 C156.875124,21.5330488 183.472256,32.5646372 203.47584,52.5811829 L203.47584,52.5811829 C223.479424,72.5990247 234.486386,99.2091187 234.478613,127.510697 L234.478613,127.510697 C234.452686,185.906438 186.92781,233.420945 128.535957,233.420945 L128.535957,233.420945 L128.49448,233.420945 C109.481159,233.410576 90.8346512,228.305015 74.571775,218.656426 L74.571775,218.656426 L70.7014515,216.360933 L30.6035524,226.874058 L41.3098055,187.792346 Z\" fill=\"url(#whatsappLinearGradient-2)\"></path>\r\n        <path d=\"M96.6782434,74.1484502 C94.2920192,68.8445776 91.781364,68.7382928 89.5117939,68.6449695 C87.6544015,68.565904 85.5300009,68.5710189 83.4081926,68.5710189 C81.2837921,68.5710189 77.8334233,69.369521 74.9157749,72.5554738 C71.9955342,75.7427228 63.7675324,83.4470773 63.7675324,99.1163139 C63.7675324,114.786847 75.181487,129.928547 76.7718711,132.05554 C78.3648475,134.178645 98.8052363,167.362845 131.176746,180.128691 C158.081068,190.737732 163.556033,188.627589 169.395218,188.096165 C175.234404,187.566037 188.238742,180.394403 190.891975,172.957057 C193.546503,165.521006 193.546503,159.146509 192.750663,157.815356 C191.954823,156.488091 189.830423,155.690955 186.645766,154.099275 C183.459813,152.506298 167.802242,144.800648 164.883297,143.737799 C161.963057,142.676247 159.839952,142.146119 157.715552,145.334664 C155.592447,148.519321 149.492734,155.690955 147.634046,157.815356 C145.776654,159.943645 143.917965,160.209357 140.733309,158.61638 C137.547356,157.018219 127.289573,153.658582 115.121255,142.809751 C105.652831,134.367884 99.2614834,123.942897 97.4027949,120.754351 C95.5454026,117.569695 97.204483,115.84451 98.8013479,114.256719 C100.232305,112.82965 101.987301,110.538045 103.580277,108.679357 C105.169365,106.819372 105.699493,105.492108 106.761045,103.367707 C107.823894,101.242011 107.292469,99.382026 106.496629,97.7890496 C105.699493,96.1960732 99.5103455,80.4464749 96.6782434,74.1484502\" fill=\"#FFFFFF\"></path>\r\n    </g>\r\n</svg>"
  ],
  "zapier": [
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#FF4F00\" d=\"M4.157 0A4.151 4.151 0 0 0 0 4.161v15.678A4.151 4.151 0 0 0 4.157 24h15.682A4.152 4.152 0 0 0 24 19.839V4.161A4.152 4.152 0 0 0 19.839 0H4.157Zm10.61 8.761h.03a.577.577 0 0 1 .23.038.585.585 0 0 1 .201.124.63.63 0 0 1 .162.431.612.612 0 0 1-.162.435.58.58 0 0 1-.201.128.58.58 0 0 1-.23.042.529.529 0 0 1-.235-.042.585.585 0 0 1-.332-.328.559.559 0 0 1-.038-.235.613.613 0 0 1 .17-.431.59.59 0 0 1 .405-.162Zm2.853 1.572c.03.004.061.004.095.004.325-.011.646.064.937.219.238.144.431.355.552.609.128.279.189.582.185.888v.193a2 2 0 0 1 0 .219h-2.498c.003.227.075.45.204.642a.78.78 0 0 0 .646.265.714.714 0 0 0 .484-.136.642.642 0 0 0 .23-.318l.915.257a1.398 1.398 0 0 1-.28.537c-.14.159-.321.284-.521.355a2.234 2.234 0 0 1-.836.136 1.923 1.923 0 0 1-1.001-.245 1.618 1.618 0 0 1-.665-.703 2.221 2.221 0 0 1-.227-1.036 1.95 1.95 0 0 1 .48-1.398 1.9 1.9 0 0 1 1.3-.488Zm-9.607.023c.162.004.325.026.48.079.207.065.4.174.563.314.26.302.393.692.366 1.088v2.276H8.53l-.109-.711h-.065c-.064.163-.155.31-.272.439a1.122 1.122 0 0 1-.374.264 1.023 1.023 0 0 1-.453.083 1.334 1.334 0 0 1-.866-.264.965.965 0 0 1-.329-.801.993.993 0 0 1 .076-.431 1.02 1.02 0 0 1 .242-.363 1.478 1.478 0 0 1 1.043-.303h.952v-.181a.696.696 0 0 0-.136-.454.553.553 0 0 0-.438-.154.695.695 0 0 0-.378.086.48.48 0 0 0-.193.254l-.99-.144a1.26 1.26 0 0 1 .257-.563c.14-.174.321-.302.533-.378.261-.091.54-.136.82-.129.053-.003.106-.007.163-.007Zm4.384.007c.174 0 .347.038.506.114.182.083.34.211.458.374.257.423.377.911.351 1.406a2.53 2.53 0 0 1-.355 1.448 1.148 1.148 0 0 1-1.009.517c-.204 0-.401-.045-.582-.136a1.052 1.052 0 0 1-.48-.457 1.298 1.298 0 0 1-.114-.234h-.045l.004 1.784h-1.059v-4.713h.904l.117.805h.057c.068-.208.177-.401.328-.56a1.129 1.129 0 0 1 .843-.344h.076v-.004Zm7.559.084h.903l.113.805h.053a1.37 1.37 0 0 1 .235-.484.813.813 0 0 1 .313-.242.82.82 0 0 1 .39-.076h.234v1.051h-.401a.662.662 0 0 0-.313.008.623.623 0 0 0-.272.155.663.663 0 0 0-.174.26.683.683 0 0 0-.027.314v1.875h-1.054v-3.666Zm-17.515.003h3.262v.896L3.73 13.104l.034.113h1.973l.042.9H2.4v-.9l1.931-1.754-.045-.117H2.441v-.896Zm11.815 0h1.055v3.659h-1.055V10.45Zm3.443.684.019.016a.69.69 0 0 0-.351.045.756.756 0 0 0-.287.204c-.11.155-.174.336-.189.522h1.545c-.034-.526-.257-.787-.74-.787h.003Zm-5.718.163c-.026 0-.057 0-.083.004a.78.78 0 0 0-.31.053.746.746 0 0 0-.257.189 1.016 1.016 0 0 0-.204.695v.064c-.015.257.057.507.204.711a.634.634 0 0 0 .253.196.638.638 0 0 0 .314.061.644.644 0 0 0 .578-.265c.14-.223.204-.48.189-.74a1.216 1.216 0 0 0-.181-.711.677.677 0 0 0-.503-.257Zm-4.509 1.266a.464.464 0 0 0-.268.102.373.373 0 0 0-.114.276c0 .053.008.106.027.155a.375.375 0 0 0 .087.132.576.576 0 0 0 .397.11v.004a.863.863 0 0 0 .563-.182.573.573 0 0 0 .211-.457v-.14h-.903Z\"/></svg>"
  ]
};

export const PROJECTS = [
  {
    "slug": "ai-voice-agent-outreach",
    "coverStages": [["clickup"], ["make"], ["retell"], ["openai", "supabase"]],
    "title": "AI Voice Agent Outreach",
    "categories": [
      "workflow",
      "ai-voice"
    ],
    "shortSummary": "An AI voice agent runs discovery calls and retrieves relevant business context during the conversation. The workflow records the call summary and lead status in ClickUp.",
    "previewSteps": ["Start outreach", "Run discovery call", "Save call summary"],
    "fullBrief": "Discovery calls and follow-up notes took separate manual effort. The agent also needed a way to answer with relevant information without loading every case study into its prompt.\n\nThe outreach workflow connects a lead pipeline to an automated discovery call. Make.com starts the call when a lead enters the outreach stage, Retell AI runs the conversation using GPT-4.1, and Supabase supplies relevant case-study context while the call is in progress. The post-call webhook returns the structured summary and status to ClickUp, where the team can review the outcome and decide what to do next.",
    "tools": [
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Starts the outreach run when a lead reaches the calling stage and handles the post-call webhook."
      },
      {
        "key": "retell",
        "name": "Retell AI",
        "roleDescription": "Dials the lead and conducts the discovery conversation, pausing to retrieve context when needed."
      },
      {
        "key": "supabase",
        "name": "Supabase",
        "roleDescription": "Stores case-study embeddings and returns the most relevant context during the call."
      },
      {
        "key": "clickup",
        "name": "ClickUp",
        "roleDescription": "Supplies the stage change that starts outreach and holds the resulting call notes and lead status."
      },
      {
        "key": "openai",
        "name": "GPT-4.1",
        "roleDescription": "Generates responses to the lead during the discovery call."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "clickup",
        "toolName": "ClickUp",
        "action": "Send the lead-stage change to Make.com to start outreach."
      },
      {
        "toolKey": "retell",
        "toolName": "Retell AI",
        "action": "Run the discovery call with GPT-4.1 and questions tailored to the lead."
      },
      {
        "toolKey": "supabase",
        "toolName": "Supabase",
        "action": "Query the vector store for case-study context relevant to the conversation."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Apply the post-call summary and outcome to the ClickUp lead record."
      }
    ],
    "outcome": "Call outcomes and summaries are recorded automatically on the lead record. The team can review structured notes without transcribing or copying the conversation."
  },
  {
    "slug": "google-drive-permission-automation",
    "title": "Google Drive Permission Automation",
    "categories": [
      "workflow",
      "api"
    ],
    "shortSummary": "A private Make.com module grants file permissions through the Google Drive API. Document workflows can set sharing permissions at the point of generation.",
    "previewSteps": ["Receive file ID", "Authorize the call", "Set file access"],
    "fullBrief": "The standard connector lacked the permission controls the workflow needed. File sharing otherwise required a separate manual action after each document was generated.\n\nThis project adds a private action to document-generation workflows that need explicit control over file permissions. A Google Cloud OAuth client authorizes a Make.com module, which sends a permissions request to Google Drive for the generated file. The module validates the requested permission and exposes the result to the parent scenario so that permission errors can be handled alongside the rest of the workflow.",
    "tools": [
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Runs the private module, passes the file ID and requested permissions, and surfaces errors to the parent scenario."
      },
      {
        "key": "googlecloud",
        "name": "Google Cloud",
        "roleDescription": "Hosts the OAuth 2.0 client that authorizes the permission request."
      },
      {
        "key": "drive",
        "name": "Google Drive",
        "roleDescription": "Applies the requested sharing permission to the target file and returns the result."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Pass the generated file ID and permission settings into the private module."
      },
      {
        "toolKey": "googlecloud",
        "toolName": "Google Cloud",
        "action": "Authorize the API call through the configured OAuth 2.0 client."
      },
      {
        "toolKey": "drive",
        "toolName": "Google Drive",
        "action": "Create the requested permission on the target file and return the result."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Validate the response and surface permission errors to the parent workflow."
      }
    ],
    "outcome": "Document-generation scenarios can apply sharing permissions automatically. Permission failures are available to the scenario for handling instead of being discovered only after someone tries to open the file."
  },
  {
    "slug": "retail-revenue-attribution",
    "title": "Retail Revenue Attribution",
    "categories": [
      "workflow",
      "api"
    ],
    "shortSummary": "A webhook integration connects completed Dutchie orders with Constant Contact campaign audiences. It records attributed revenue and can trigger a post-purchase follow-up.",
    "previewSteps": ["Capture order", "Match customer", "Record attribution"],
    "fullBrief": "Order data and campaign data lived in separate systems. Matching buyers to email audiences by hand delayed reporting and follow-up.\n\nThis integration brings point-of-sale and online order events into an email marketing workflow. A Dutchie webhook supplies completed-order data, which Make.com normalizes so that customer identifiers can be matched to the appropriate Constant Contact records. The workflow records the revenue attribution and uses the purchase event to start the relevant retention sequence.",
    "tools": [
      {
        "key": "dutchie",
        "name": "Dutchie",
        "roleDescription": "Emits completed-order events with purchase and customer details from the point of sale and online ordering."
      },
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Normalizes the customer identifiers and prepares the order event for audience matching."
      },
      {
        "key": "constantcontact",
        "name": "Constant Contact",
        "roleDescription": "Supplies the audience records used for attribution and runs the post-purchase follow-up sequence."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "dutchie",
        "toolName": "Dutchie",
        "action": "Capture completed orders from the point of sale and online ordering."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Normalize customer identifiers and prepare the order data for matching."
      },
      {
        "toolKey": "constantcontact",
        "toolName": "Constant Contact",
        "action": "Match the customer, record attribution, and trigger the relevant follow-up."
      }
    ],
    "outcome": "Campaign records can reflect matched purchase activity without a manual reconciliation step. Follow-up can begin from the same order event."
  },
  {
    "slug": "whatsapp-business-ai-auto-responder",
    "coverStages": [["whatsapp"], ["make"], ["gemini"]],
    "title": "WhatsApp Business AI Auto-Responder",
    "categories": [
      "workflow",
      "api"
    ],
    "shortSummary": "The workflow routes incoming WhatsApp Business Cloud messages to Google Gemini for a context-aware draft. It sends an appropriate reply or template through the same conversation.",
    "previewSteps": ["Receive message", "Draft reply", "Send response"],
    "fullBrief": "Incoming messages needed timely handling, and the reply action depended on sender state. Handling each message manually added delay and made response routing inconsistent.\n\nThe project handles incoming customer messages through a webhook rather than periodically checking the inbox. Make.com receives the event, passes the relevant message content to Google Gemini, and uses the sender state to choose the appropriate response route. WhatsApp Business Cloud handles the outbound template or direct reply.",
    "tools": [
      {
        "key": "whatsapp",
        "name": "WhatsApp Business Cloud",
        "roleDescription": "Delivers inbound message events and sends the outbound template or direct reply."
      },
      {
        "key": "gemini",
        "name": "Google Gemini",
        "roleDescription": "Interprets the incoming message and drafts a context-aware response."
      },
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Extracts the message fields, checks sender status, and selects the correct response route."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "whatsapp",
        "toolName": "WhatsApp Business Cloud",
        "action": "Send an event when a customer message arrives."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Extract message content and the sender details from the webhook."
      },
      {
        "toolKey": "gemini",
        "toolName": "Google Gemini",
        "action": "Draft a reply that addresses the message intent."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Validate the sender state and dispatch the appropriate template or direct reply through WhatsApp Business Cloud."
      }
    ],
    "outcome": "Incoming messages can receive a reply without someone monitoring the inbox continuously. Sender validation and response routing are part of the same workflow."
  },
  {
    "slug": "multi-channel-social-media-auto-publisher",
    "coverStages": [["airtable"], ["make"], ["claude"], ["instagram", "facebook", "linkedin"]],
    "title": "Multi-Channel Social Media Auto-Publisher",
    "categories": [
      "workflow"
    ],
    "shortSummary": "Approved Airtable content is turned into channel-specific posts with Anthropic Claude. Make.com routes each post to Instagram, Facebook, or LinkedIn.",
    "previewSteps": ["Read approved post", "Write channel copy", "Publish posts"],
    "fullBrief": "Publishing the same campaign to multiple platforms meant repeatedly adapting captions, handling different media formats, and uploading each post by hand.\n\nThe publishing workflow turns approved content records into platform-specific posts. Make.com watches Airtable, reads the media type, and downloads the associated asset. Anthropic Claude drafts copy in a structured format, which the workflow parses and routes to the appropriate Instagram, Facebook, and LinkedIn publishing actions.",
    "tools": [
      {
        "key": "airtable",
        "name": "Airtable",
        "roleDescription": "Holds the approved content records and media references that trigger publishing."
      },
      {
        "key": "claude",
        "name": "Anthropic Claude",
        "roleDescription": "Generates channel-specific captions and copy in a structured format."
      },
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Downloads the media, parses the generated copy, and routes each post to the appropriate publishing action."
      },
      {
        "key": "instagram",
        "name": "Instagram",
        "roleDescription": "Receives the Instagram version of the post and its media."
      },
      {
        "key": "facebook",
        "name": "Facebook",
        "roleDescription": "Publishes the Facebook version to the connected page."
      },
      {
        "key": "linkedin",
        "name": "LinkedIn",
        "roleDescription": "Publishes the LinkedIn version with its channel-specific copy."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "airtable",
        "toolName": "Airtable",
        "action": "Read the approved content record and its media reference."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Download the asset and choose the route for its media type."
      },
      {
        "toolKey": "claude",
        "toolName": "Anthropic Claude",
        "action": "Generate structured captions and copy for each channel."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Parse the structured copy and publish each version to Instagram, Facebook, and LinkedIn using the correct media action."
      }
    ],
    "outcome": "One approved content item can start publishing across the connected channels. Copy and media handling are set by the workflow, reducing repeated preparation and upload work."
  },
  {
    "slug": "rest-and-odata-api-chaining",
    "title": "REST and OData API Chaining",
    "categories": [
      "api"
    ],
    "shortSummary": "Make.com routes requests to REST endpoints and chains dependent OData lookups. Query filters narrow the records returned by the chained requests.",
    "previewSteps": ["Route request", "Chain lookups", "Return filtered data"],
    "fullBrief": "A single endpoint did not provide enough context for every request. Chained lookups required routing, parameter mapping, and filtering across separate responses.\n\nThis build uses a Make.com router to select the right query path from the incoming parameters. One branch calls a vehicle catalog endpoint directly, while the other chains people and airport lookups against an OData travel service. Values from earlier responses become filters for later requests, allowing the scenario to assemble a targeted result from multiple endpoints.",
    "tools": [
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Routes each incoming request and maps values from earlier responses into later API queries."
      },
      {
        "key": "http-rest",
        "name": "HTTP REST API",
        "roleDescription": "Provides the vehicle catalog endpoint and the responses used by the chained lookup."
      },
      {
        "key": "odata",
        "name": "OData",
        "roleDescription": "Supplies server-side query filters for the people and airport lookups."
      },
      {
        "key": "json",
        "name": "JSON",
        "roleDescription": "Carries structured response fields so later actions can read and map them."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Route the request based on its parameters."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Call the vehicle catalog endpoint directly when the request requires it."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "For travel requests, chain the OData lookups and apply server-side filters using earlier responses."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Read the returned JSON and pass the targeted results to the next action."
      }
    ],
    "outcome": "The scenario handles both direct and dependent API requests from one entry point. Server-side filters limit the data the later steps need to inspect."
  },
  {
    "slug": "multi-api-array-and-data-orchestration",
    "title": "Multi-API Array and Data Orchestration",
    "categories": [
      "workflow",
      "api"
    ],
    "shortSummary": "Make.com fetches paginated datasets from multiple APIs and restructures nested records. The workflow combines the processed results into a report delivered through Gmail.",
    "previewSteps": ["Fetch API pages", "Combine records", "Email the report"],
    "fullBrief": "The source APIs returned paginated data in different shapes. Comparing and combining the relevant records otherwise required repetitive filtering and restructuring.\n\nA Make.com scenario branches into several specialized data-processing routes. It collects paginated responses, iterates through nested country-level records, and applies filters before aggregating the relevant values. Structured results from the branches are formatted into a report and sent through Gmail as one output.",
    "tools": [
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Runs the processing branches and handles pagination, iteration, filtering, and aggregation."
      },
      {
        "key": "http-rest",
        "name": "HTTP REST API",
        "roleDescription": "Returns paginated source records from the external APIs."
      },
      {
        "key": "json",
        "name": "JSON",
        "roleDescription": "Provides a consistent structure for the normalized records before report formatting."
      },
      {
        "key": "gmail",
        "name": "Gmail",
        "roleDescription": "Delivers the assembled report to the intended recipients."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Route the job to the specialized data-processing branches."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Fetch API pages and iterate through the nested arrays."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Filter relevant records and aggregate the results into a consistent JSON structure."
      },
      {
        "toolKey": "gmail",
        "toolName": "Gmail",
        "action": "Send the assembled report to the intended recipients."
      }
    ],
    "outcome": "Several differently structured API responses become a single report. The process handles pagination, filtering, and formatting without manual consolidation."
  },
  {
    "slug": "multi-branch-google-forms-intake-engine",
    "title": "Multi-Branch Google Forms Intake Engine",
    "categories": [
      "workflow",
      "api"
    ],
    "shortSummary": "A Google Forms submission starts an intake workflow that provisions a Google Sheets workbook. Make.com routes the details to the appropriate records and sends a confirmation through Gmail.",
    "previewSteps": ["Capture intake", "Write workbook", "Email confirmation"],
    "fullBrief": "Each intake response could require different records and messages. Creating workbooks, filing answers, and writing confirmations manually slowed the handoff.\n\nThe workflow captures structured Google Forms submissions through a webhook, then provisions a Google Sheets workbook for each submission. Make.com organizes the submitted details into the relevant intake, meeting, pricing, or agreement branches. Each branch writes the information to the workbook and uses Gmail to send the appropriate confirmation.",
    "tools": [
      {
        "key": "forms",
        "name": "Google Forms",
        "roleDescription": "Collects the intake answers that start the workflow."
      },
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Receives the webhook and chooses the route for intake, meeting, pricing, or agreement details."
      },
      {
        "key": "sheets",
        "name": "Google Sheets",
        "roleDescription": "Stores the records in the workbook provisioned for the submission."
      },
      {
        "key": "gmail",
        "name": "Gmail",
        "roleDescription": "Sends the confirmation associated with the chosen intake route."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "forms",
        "toolName": "Google Forms",
        "action": "Capture the submitted intake details."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Receive the webhook and route the response by intake type."
      },
      {
        "toolKey": "sheets",
        "toolName": "Google Sheets",
        "action": "Create the workbook and write the relevant records."
      },
      {
        "toolKey": "gmail",
        "toolName": "Gmail",
        "action": "Send a confirmation tailored to the selected intake route."
      }
    ],
    "outcome": "Each submission creates its own workbook and triggers the appropriate confirmation. Routing and record creation happen as part of the same intake run."
  },
  {
    "slug": "facebook-lead-capture-and-validation-pipeline",
    "title": "Facebook Lead Capture and Validation Pipeline",
    "categories": [
      "workflow"
    ],
    "shortSummary": "The workflow normalizes Facebook lead submissions and standardizes phone numbers. It writes each lead to Google Sheets and sends a Gmail notification.",
    "previewSteps": ["Capture lead", "Normalize fields", "Log and alert"],
    "fullBrief": "Lead payloads contained nested fields and inconsistent phone formats. Copying the results into a tracker made it difficult to keep records and notifications aligned.\n\nThe pipeline processes leads captured from Facebook Pages. Make.com extracts nested field arrays, assembles a consistent record, and standardizes the phone number before passing the lead to Google Sheets. A Gmail notification gives the team a prompt to follow up once the lead is recorded.",
    "tools": [
      {
        "key": "facebook",
        "name": "Facebook",
        "roleDescription": "Provides the lead payload and its submitted fields from the connected page."
      },
      {
        "key": "make",
        "name": "Make.com",
        "roleDescription": "Unpacks nested values, maps the fields into a consistent record, and standardizes the phone number."
      },
      {
        "key": "sheets",
        "name": "Google Sheets",
        "roleDescription": "Appends the normalized lead to the shared tracker."
      },
      {
        "key": "gmail",
        "name": "Gmail",
        "roleDescription": "Notifies the team when a lead is ready for follow-up."
      }
    ],
    "workflowSteps": [
      {
        "toolKey": "facebook",
        "toolName": "Facebook",
        "action": "Capture the submitted lead fields."
      },
      {
        "toolKey": "make",
        "toolName": "Make.com",
        "action": "Unpack nested values and normalize the field names and phone number."
      },
      {
        "toolKey": "sheets",
        "toolName": "Google Sheets",
        "action": "Append the structured lead to the shared tracker."
      },
      {
        "toolKey": "gmail",
        "toolName": "Gmail",
        "action": "Send an alert for follow-up."
      }
    ],
    "outcome": "Leads arrive in a consistent format in the tracker, and the team receives a notification from the same run. Manual copy-and-paste and phone formatting are removed from the intake path."
  }
];
