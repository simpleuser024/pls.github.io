
import os
import re

def remove_comments(content, file_extension):
    if file_extension == '.html':
        # Remove HTML comments <!-- ... -->
        content = re.sub(r'<!--[\s\S]*?-->', '', content)
    elif file_extension == '.css':
        # Remove CSS comments /* ... */
        content = re.sub(r'/\*[\s\S]*?\*/', '', content)
    elif file_extension == '.js':
        # Remove JS multi-line comments /* ... */
        content = re.sub(r'/\*[\s\S]*?\*/', '', content)
        # Remove JS single-line comments // ... (careful with URLs)
        # Simplified regex for single line comments, ignoring http://
        lines = content.split('\n')
        new_lines = []
        for line in lines:
            # Check for // but not inside quotes (simple check)
            if '//' in line:
                # Basic safety: if http:// or https:// is present, maybe skip or be careful
                if 'http://' in line or 'https://' in line:
                    # Very cautious: If it looks like a URL, don't strip.
                    # This is a simple script, avoiding complex parsing.
                    pass 
                else:
                    # Strip from // onwards
                    line = line.split('//')[0]
            new_lines.append(line)
        content = '\n'.join(new_lines)
    
    return content

def format_code(content):
    # Basic formatting: remove multiple empty lines
    content = re.sub(r'\n\s*\n\s*\n', '\n\n', content)
    # Trim trailing whitespace
    lines = content.split('\n')
    lines = [line.rstrip() for line in lines]
    return '\n'.join(lines)

def process_directory(directory):
    for root, dirs, files in os.walk(directory):
        if 'node_modules' in dirs:
            dirs.remove('node_modules') # Skip node_modules
        
        for file in files:
            if file.endswith(('.html', '.css', '.js')):
                file_path = os.path.join(root, file)
                print(f"Processing {file_path}...")
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    original_content = content
                    ext = os.path.splitext(file)[1]
                    
                    content = remove_comments(content, ext)
                    content = format_code(content)
                    
                    if content != original_content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        print(f"  Fixed {file}")
                    else:
                        print(f"  No changes needed.")
                        
                except Exception as e:
                    print(f"  Error processing {file}: {e}")

if __name__ == "__main__":
    target_dir = r"d:/xampp/htdocs/E-project-website"
    process_directory(target_dir)
