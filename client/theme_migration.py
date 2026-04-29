import os
import re

files_to_update = [
    'src/pages/Home.jsx',
    'src/pages/About.jsx',
    'src/pages/Services.jsx',
    'src/pages/CaseStudies.jsx',
    'src/pages/Contact.jsx',
    'src/components/Navbar.jsx'
]

replacements = [
    # Gradients & Utilities
    (r'from-white', 'from-surface'),
    (r'via-gray-50', 'via-surface-muted'),
    (r'to-white', 'to-surface'),
    
    # Backgrounds
    (r'bg-white(\/\d+)?', r'bg-surface\1'),
    (r'bg-gray-50(\/\d+)?', r'bg-surface-muted\1'),
    
    # Text
    (r'text-gray-900', 'text-foreground'),
    (r'text-gray-800', 'text-foreground'),
    (r'text-gray-700', 'text-foreground-muted'),
    (r'text-gray-600', 'text-foreground-muted'),
    (r'text-gray-500', 'text-foreground-muted'),
    (r'text-gray-400', 'text-foreground-muted'),
    
    # Borders
    (r'border-gray-100', 'border-border'),
    (r'border-gray-200', 'border-border'),
    (r'border-gray-300', 'border-border'),
    
    # Variables to Tailwind v4 classes
    (r'text-\[var\(--primary\)\]', 'text-primary'),
    (r'text-\[var\(--accent\)\]', 'text-accent'),
    (r'bg-\[var\(--primary\)\]', 'bg-primary text-primary-foreground'),
    (r'bg-\[var\(--accent\)\]', 'bg-accent text-white'), # Wait, accent might not need text-white if it's already there, but let's just do bg-accent
    (r'border-\[var\(--primary\)\]', 'border-primary'),
    (r'border-\[var\(--accent\)\]', 'border-accent'),
]

for filepath in files_to_update:
    if not os.path.exists(filepath):
        print(f"Skipping {filepath}, does not exist.")
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for old, new in replacements:
        content = re.sub(old, new, content)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Migrated {filepath}")
