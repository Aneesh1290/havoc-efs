import os

dirs_to_check = [
    r'd:\tp\Havoc\Havoc EFS Frontend',
    r'd:\tp\Havoc\Havoc Aviation'
]

old_num_1 = '+91 91535 45654'
old_num_2 = '9153545654'
old_num_3 = '91535 45654'

new_num = '+91 7259746767'
new_num_raw = '7259746767'
new_num_tel = 'tel:+917259746767'

for d in dirs_to_check:
    if os.path.exists(d):
        for root, dirs, files in os.walk(d):
            if '.git' in root:
                continue
            for file in files:
                if file.endswith('.html') or file.endswith('.css') or file.endswith('.js'):
                    path = os.path.join(root, file)
                    try:
                        with open(path, 'r', encoding='utf-8') as f:
                            content = f.read()
                        
                        modified = False
                        if old_num_1 in content:
                            content = content.replace(old_num_1, new_num)
                            modified = True
                        if old_num_3 in content:
                            content = content.replace(old_num_3, new_num_raw)
                            modified = True
                        if old_num_2 in content:
                            content = content.replace(old_num_2, new_num_raw)
                            modified = True
                        if 'tel:+919153545654' in content:
                            content = content.replace('tel:+919153545654', new_num_tel)
                            modified = True
                        if 'tel:9153545654' in content:
                            content = content.replace('tel:9153545654', new_num_tel)
                            modified = True
                        if 'tel:+91 91535 45654' in content:
                            content = content.replace('tel:+91 91535 45654', new_num_tel)
                            modified = True
                            
                        if modified:
                            with open(path, 'w', encoding='utf-8') as f:
                                f.write(content)
                            print(f'Updated {path}')
                    except Exception as e:
                        pass
