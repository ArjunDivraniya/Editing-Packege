from PIL import Image, ImageDraw, ImageFont
import os

# Create a new image with white background
img_size = 64
img = Image.new('RGB', (img_size, img_size), 'white')
d = ImageDraw.Draw(img)

# Use a default font
font_size = 12
try:
    font = ImageFont.truetype("arial.ttf", font_size)
except:
    font = ImageFont.load_default()

# Draw the text
text = "AD"  # Using initials for better visibility
# Calculate text position to center it
text_bbox = d.textbbox((0, 0), text, font=font)
text_width = text_bbox[2] - text_bbox[0]
text_height = text_bbox[3] - text_bbox[1]
position = ((img_size - text_width) // 2, (img_size - text_height) // 2)

d.text(position, text, fill='black', font=font)

# Save as favicon.ico
favicon_path = os.path.join('public', 'favicon.ico')
img.save(favicon_path, format='ICO', sizes=[(32, 32)])
print(f"Favicon generated at: {favicon_path}")
