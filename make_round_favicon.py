import PIL.Image
import PIL.ImageDraw
import os

def make_round_favicon(input_path, output_path, size=(64, 64)):
    try:
        # Open the input image
        img = PIL.Image.open(input_path).convert("RGBA")
        
        # Resize image to the desired size (high quality)
        img = img.resize(size, PIL.Image.Resampling.LANCZOS)
        
        # Create a mask
        mask = PIL.Image.new('L', size, 0)
        draw = PIL.ImageDraw.Draw(mask)
        draw.ellipse((0, 0) + size, fill=255)
        
        # Apply the mask
        output = PIL.Image.new('RGBA', size, (0, 0, 0, 0))
        output.paste(img, (0, 0), mask=mask)
        
        # Save the output
        output.save(output_path)
        print(f"Successfully created round favicon at {output_path}")
        
    except Exception as e:
        print(f"Error creating favicon: {e}")

if __name__ == "__main__":
    input_file = "src/assets/logo.png"
    output_file = "public/favicon.png"
    
    if os.path.exists(input_file):
        make_round_favicon(input_file, output_file)
    else:
        print(f"Input file not found: {input_file}")
