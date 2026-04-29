import os
import re

files_to_update = [
    'src/pages/Home.jsx',
    'src/pages/About.jsx',
    'src/pages/Services.jsx',
    'src/pages/CaseStudies.jsx',
    'src/pages/Contact.jsx'
]

replacements = [
    # Typography tightening
    (r'tracking-widest', 'tracking-wider'),
    (r'font-bold leading-tight', 'font-black leading-[1.05] tracking-tight'),
    (r'font-bold leading-\[1.1\]', 'font-black leading-[1.05] tracking-tight'),
    (r'font-bold leading-\[1.0\]', 'font-black leading-[1.05] tracking-tight'),
    (r'text-6xl md:text-8xl', 'text-6xl md:text-7xl lg:text-[5.5rem] tracking-tighter'),
    (r'text-6xl md:text-7xl', 'text-5xl md:text-6xl lg:text-7xl tracking-tighter'),
    (r'font-bold', 'font-bold tracking-tight'),
    
    # Radiuses & Glass 
    (r'rounded ', 'rounded-2xl '),
    (r'rounded-lg', 'rounded-2xl'),
    (r'rounded-xl', 'rounded-2xl'),
    (r'rounded-none', 'rounded-xl'), # for inputs
    
    # Enhance specific backgrounds to soft mesh/blobs
    (r'opacity-10(?!\])', 'opacity-30 blur-3xl mix-blend-multiply'),
    (r'opacity-5(?!\])', 'opacity-20 blur-3xl mix-blend-multiply'),
    
    # Shadow and interaction improvements
    (r'shadow-sm hover:shadow-xl', 'shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300'),
    (r'shadow-sm', 'shadow-[0_8px_30px_rgb(0,0,0,0.04)]'),
    (r'hover:shadow-lg', 'hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300'),
    
    # Inputs
    (r'form-input', 'form-input border-0 bg-gray-50/50 shadow-inner focus:bg-white focus:ring-2 focus:ring-[var(--accent)]'),
    
    # Fix the bold double replacement
    (r'font-bold tracking-tight tracking-tight', 'font-bold tracking-tight'),
    (r'font-black leading-\[1.05\] tracking-tight tracking-tight', 'font-black leading-[1.05] tracking-tight'),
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
    
    print(f"Polished {filepath}")
