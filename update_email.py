import os

d = r'd:\tp\Havoc\Havoc EFS Frontend'

old_email = 'info@havocefs.com'
new_email = 'havocefs@gmail.com'

for root, dirs, files in os.walk(d):
    if '.git' in root:
        continue
    for file in files:
        if file.endswith('.html') or file.endswith('.css') or file.endswith('.js'):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                if old_email in content:
                    content = content.replace(old_email, new_email)
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f'Updated {path}')
            except Exception as e:
                pass
