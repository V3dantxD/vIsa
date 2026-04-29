import os
import re

files_to_update = [
    'src/pages/Home.jsx',
    'src/pages/About.jsx',
    'src/pages/Services.jsx',
    'src/pages/CaseStudies.jsx',
    'src/pages/Contact.jsx'
]

for filepath in files_to_update:
    if not os.path.exists(filepath):
        print(f"Skipping {filepath}, does not exist.")
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    content = re.sub(r' mix-blend-multiply0?', '', content)
    content = re.sub(r'mix-blend-multiply0? ', '', content)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Cleaned {filepath}")
