import os
import sys
import subprocess

# List of folders to create
folders = [
    "assets/images",
    "assets/projects",
    "assets/certificates",
    "assets/awards",
    "assets/cv"
]

print("Creating directory structure...")
for folder in folders:
    os.makedirs(folder, exist_ok=True)
    print(f"Created/verified: {folder}")

# Attempt to install Pillow if not available
try:
    from PIL import Image, ImageDraw, ImageFont
    print("Pillow is already installed.")
except ImportError:
    print("Pillow not found. Installing Pillow...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
        from PIL import Image, ImageDraw, ImageFont
        print("Pillow installed successfully.")
    except Exception as e:
        print(f"Error installing Pillow: {e}")
        print("Creating placeholder files as basic images is not possible. Writing empty placeholder files.")
        # Fallback to writing dummy binary files to prevent 404s
        placeholders = [
            ("assets/images/profile.jpg", "Profile Photo"),
            ("assets/projects/rfid-attendance.jpg", "RFID Attendance Project"),
            ("assets/projects/task-management.jpg", "Task Management Project"),
            ("assets/projects/supermarket-system.jpg", "Supermarket System Project"),
            ("assets/certificates/google-cybersecurity.jpg", "Google Cybersecurity Certificate"),
            ("assets/awards/ideasprint-2026.jpg", "Ideasprint 2026 Award"),
            ("assets/awards/sliot-finalist.jpg", "SLIOT Finalist Award"),
            ("assets/awards/startup-spark.jpg", "Startup Spark Award"),
            ("assets/awards/trinova.jpg", "Trinova Award")
        ]
        for path, label in placeholders:
            if not os.path.exists(path):
                with open(path, "wb") as f:
                    # Write 1x1 grey JPEG byte array
                    f.write(b'\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x01\x00H\x00H\x00\x00\xff\xdb\x00C\x00\x08\x06\x06\x07\x06\x05\x08\x07\x07\x07\t\t\x08\n\x0c\x14\r\x0c\x0b\x0b\x0c\x19\x12\x13\x0f\x14\x1d\x1a\x1f\x1e\x1d\x1a\x1c\x1c$+.0#$34\xff\xc0\x00\x0b\x08\x00\x01\x00\x01\x01\x01\x11\x00\xff\xc4\x00\x1f\x00\x00\x01\x05\x01\x01\x01\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x01\x02\x03\x04\x05\x06\x07\x08\t\n\x0b\xff\xda\x00\x08\x01\x01\x00\x00?\x00\x37\xff\xd9')
                print(f"Created basic 1x1 placeholder: {path}")
        
        # Create empty PDF
        cv_path = "assets/cv/Bajithan_Sivathasan_CV.pdf"
        if not os.path.exists(cv_path):
            with open(cv_path, "w") as f:
                f.write("%PDF-1.4 ... (Placeholder CV PDF)")
            print(f"Created CV placeholder: {cv_path}")
        sys.exit(0)

# If Pillow is available, let's create nice JPEGs
def create_jpeg_placeholder(filename, text, size=(800, 500), bg_color=(15, 17, 26), text_color=(0, 242, 254)):
    print(f"Generating image placeholder: {filename}")
    image = Image.new("RGB", size, bg_color)
    draw = ImageDraw.Draw(image)
    
    # Draw simple techy details
    # Border
    draw.rectangle([10, 10, size[0]-10, size[1]-10], outline=(59, 130, 246), width=2)
    # Corner brackets
    l = 30
    draw.line([10, 10, 10+l, 10], fill=text_color, width=4)
    draw.line([10, 10, 10, 10+l], fill=text_color, width=4)
    draw.line([size[0]-10, 10, size[0]-10-l, 10], fill=text_color, width=4)
    draw.line([size[0]-10, 10, size[0]-10, 10+l], fill=text_color, width=4)
    draw.line([10, size[1]-10, 10+l, size[1]-10], fill=text_color, width=4)
    draw.line([10, size[1]-10, 10, size[1]-10-l], fill=text_color, width=4)
    draw.line([size[0]-10, size[1]-10, size[0]-10-l, size[1]-10], fill=text_color, width=4)
    draw.line([size[0]-10, size[1]-10, size[0]-10, size[1]-10-l], fill=text_color, width=4)
    
    # Draw text
    # Try to load a default font
    try:
        font = ImageFont.load_default()
    except IOError:
        font = None
        
    # Draw centered text
    try:
        if hasattr(draw, "textbbox"):
            bbox = draw.textbbox((0, 0), text, font=font)
            w = bbox[2] - bbox[0]
            h = bbox[3] - bbox[1]
        else:
            w, h = draw.textsize(text, font=font)
    except:
        w, h = len(text) * 6, 10
        
    x = (size[0] - w) / 2
    y = (size[1] - h) / 2
    draw.text((x, y), text, fill=text_color, font=font)
    image.save(filename, "JPEG")

# Create specific assets
create_jpeg_placeholder("assets/images/profile.jpg", "Bajithan Sivathasan\n[ Profile Image Placeholder ]", size=(400, 400))
create_jpeg_placeholder("assets/projects/rfid-attendance.jpg", "RFID Attendance Marking System\n[ Project Image Placeholder ]")
create_jpeg_placeholder("assets/projects/task-management.jpg", "Task Management System\n[ Project Image Placeholder ]")
create_jpeg_placeholder("assets/projects/supermarket-system.jpg", "Supermarket System\n[ Project Image Placeholder ]")
create_jpeg_placeholder("assets/certificates/google-cybersecurity.jpg", "Google Cybersecurity Certification\n[ Certificate Image Placeholder ]", size=(800, 600))
create_jpeg_placeholder("assets/awards/ideasprint-2026.jpg", "Champion - Ideasprint 2026\n[ Award Image Placeholder ]", size=(800, 600))
create_jpeg_placeholder("assets/awards/sliot-finalist.jpg", "Finalist - SLIOT Competition\n[ Award Image Placeholder ]", size=(800, 600))
create_jpeg_placeholder("assets/awards/startup-spark.jpg", "Top 20 - Startup Spark 2.0\n[ Award Image Placeholder ]", size=(800, 600))
create_jpeg_placeholder("assets/awards/trinova.jpg", "Top 10 - TRINOVA Startup\n[ Award Image Placeholder ]", size=(800, 600))

# Write a basic PDF placeholder
cv_path = "assets/cv/Bajithan_Sivathasan_CV.pdf"
if not os.path.exists(cv_path):
    pdf_content = (
        b"%PDF-1.4\n"
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R >>\nendobj\n"
        b"4 0 obj\n<< /Length 51 >>\nstream\n"
        b"BT\n/F1 12 Tf\n72 712 Td\n(Bajithan Sivathasan CV Placeholder) Tj\nET\n"
        b"endstream\nendobj\n"
        b"xref\n0 5\n0000000000 65535 f\n0000000009 00000 n\n0000000056 00000 n\n0000000111 00000 n\n0000000204 00000 n\n"
        b"trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n306\n%%EOF\n"
    )
    with open(cv_path, "wb") as f:
        f.write(pdf_content)
    print(f"Created CV PDF placeholder: {cv_path}")

print("Placeholder generation complete!")
