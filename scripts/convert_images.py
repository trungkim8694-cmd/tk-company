import os
from PIL import Image

def convert_to_webp(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                filepath = os.path.join(root, file)
                # Keep original filename without extension
                filename = os.path.splitext(file)[0]
                webp_filepath = os.path.join(root, f"{filename}.webp")
                
                try:
                    with Image.open(filepath) as img:
                        # Convert to RGB if PNG has alpha channel but saving as WebP (WebP supports alpha, but to be safe)
                        # Actually WebP supports RGBA natively, so no need to convert if not necessary.
                        img.save(webp_filepath, 'webp', quality=85)
                    print(f"Converted: {filepath} -> {webp_filepath}")
                    os.remove(filepath)
                except Exception as e:
                    print(f"Error converting {filepath}: {e}")

if __name__ == "__main__":
    convert_to_webp("/Users/kimtrung/TK-nextjs/web/public/images")
