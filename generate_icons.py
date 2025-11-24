#!/usr/bin/env python3
"""
Simple icon generator for the Auto Scroll extension.
Creates basic placeholder icons with a down arrow symbol.
"""

import os

def create_png_from_base64():
    """Create PNG icons from base64 encoded data"""
    import base64

    # Simple 128x128 black square with white down arrow (base64 encoded PNG)
    # This is a minimal placeholder - replace with proper icons later
    icon_128_b64 = "iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAJASURBVHic7dNBDQAgEACh+TfdFxEhEOxVJHbvzMyAlxcADwEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEIEoAgAQgSgCABCBKAIAEI+gBxOADBZhRb5gAAAABJRU5ErkJggg=="

    # Decode and write icon128.png
    icon_data = base64.b64decode(icon_128_b64)
    with open('icons/icon128.png', 'wb') as f:
        f.write(icon_data)

    print("Created icon128.png")
    print("\nNote: You'll need to create icon48.png and icon16.png")


def try_pillow_resize():
    """Try to use Pillow to resize icons"""
    try:
        from PIL import Image

        if not os.path.exists('icons/icon128.png'):
            print("icon128.png not found. Please create it first.")
            return False

        # Open the 128x128 icon
        img = Image.open('icons/icon128.png')

        # Resize to 48x48
        img_48 = img.resize((48, 48), Image.Resampling.LANCZOS)
        img_48.save('icons/icon48.png')
        print("Created icon48.png")

        # Resize to 16x16
        img_16 = img.resize((16, 16), Image.Resampling.LANCZOS)
        img_16.save('icons/icon16.png')
        print("Created icon16.png")

        return True

    except ImportError:
        print("Pillow (PIL) not installed.")
        print("Install it with: pip3 install Pillow")
        print("Or manually resize icon128.png to 48x48 and 16x16")
        return False

def main():
    print("Auto Scroll Extension - Icon Generator")
    print("=" * 50)

    # Create icons directory if it doesn't exist
    os.makedirs('icons', exist_ok=True)

    # Create base icon
    create_png_from_base64()

    # Try to resize with Pillow
    print("\nAttempting to create additional sizes...")
    if not try_pillow_resize():
        print("\nManual steps needed:")
        print("1. Open icons/icon128.png in an image editor")
        print("2. Resize to 48x48 and save as icon48.png")
        print("3. Resize to 16x16 and save as icon16.png")
    else:
        print("\nAll icons created successfully!")


if __name__ == '__main__':
    main()
