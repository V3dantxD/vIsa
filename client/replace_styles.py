import os
import re

files_to_update = [
    'src/pages/About.jsx',
    'src/pages/Services.jsx',
    'src/pages/CaseStudies.jsx',
    'src/pages/Contact.jsx',
    'src/components/Footer.jsx'
]

replacements = [
    (r'bg-\[\#060d16\]', 'bg-white'),
    (r'bg-\[\#0d1b2a\]/\d+', 'bg-gray-50'),
    (r'bg-\[\#0d1b2a\]', 'bg-gray-50'),
    (r'bg-\[\#d4a017\]/10', 'bg-gray-50'),
    
    (r'border-\[\#d4a017\]/\d+', 'border-gray-200'),
    (r'border-\[\#e8e4dc\]/\d+', 'border-gray-300'),
    
    (r'text-\[\#e8e4dc\]/80', 'text-gray-700'),
    (r'text-\[\#e8e4dc\]/70', 'text-gray-600'),
    (r'text-\[\#e8e4dc\]/60', 'text-gray-500'),
    (r'text-\[\#e8e4dc\]/50', 'text-gray-500'),
    (r'text-\[\#e8e4dc\]/40', 'text-gray-400'),
    (r'text-\[\#e8e4dc\]/30', 'text-gray-400'),
    (r'text-\[\#e8e4dc\]', 'text-gray-900'),
    
    (r'text-\[\#d4a017\]', 'text-[var(--primary)]'),
    (r'text-gold-gradient', 'text-[var(--accent)]'),
    
    (r'bg-\[\#d4a017\]', 'bg-[var(--primary)]'),
    (r'hover:bg-\[\#f0c96b\]', 'hover:bg-opacity-90'),
    (r'text-\[\#060d16\]', 'text-white'),
    
    (r'card-glow', 'shadow-sm hover:shadow-lg transition-shadow border border-gray-100'),
    (r'gold-underline', 'border-b-2 border-[var(--accent)] inline-block')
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
    
    print(f"Updated {filepath}")
