import os
import re

files_to_update = [
    'src/pages/Home.jsx',
    'src/pages/About.jsx',
    'src/pages/Services.jsx',
    'src/pages/CaseStudies.jsx',
    'src/pages/Contact.jsx',
    'src/components/Footer.jsx',
    'src/components/Navbar.jsx'
]

replacements = [
    # Footer missed colors
    (r'bg-white', 'bg-surface'),
    (r'border-gray-200', 'border-border'),
    (r'text-gray-500', 'text-foreground-muted'),
    (r'text-gray-400', 'text-foreground-muted'),
    (r'text-gray-900', 'text-foreground'),
    (r'bg-gray-200', 'bg-border'),
    
    # Dull boxes -> Cool boxes
    # Find bg-surface-muted cards and make them cool
    (r'bg-surface-muted rounded-2xl shadow-\[.*?\] hover:shadow-\[.*?\] hover:-translate-y-1 transition-all duration-300 border border-border group cursor-pointer', 'cool-box group cursor-pointer'),
    (r'bg-surface-muted rounded-xl shadow-sm border border-border p-8 hover:shadow-\[.*?\] hover:-translate-y-1 transition-all duration-300', 'cool-box p-8'),
    (r'bg-surface-muted rounded-[a-z0-9]+ shadow-sm border border-border', 'cool-box'),
    (r'bg-surface-muted border border-border', 'cool-box'),
    (r'border border-border p-6 bg-surface-muted', 'cool-box p-6'),
    
    # Cool buttons
    (r'bg-primary text-primary-foreground text-white font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-all duration-300 disabled:opacity-50 group', 'cool-button px-8 py-4 uppercase tracking-wider text-sm group'),
    (r'bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-all duration-300 disabled:opacity-50 group', 'cool-button px-8 py-4 uppercase tracking-wider text-sm group'),
    (r'bg-accent text-white rounded font-body font-bold uppercase tracking-wider text-sm shadow-lg hover:shadow-xl hover:bg-orange-500 transition-all duration-300 group', 'cool-button px-10 py-5 uppercase tracking-wider text-sm group'),
]

for filepath in files_to_update:
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for old, new in replacements:
        content = re.sub(old, new, content)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Styled {filepath}")
