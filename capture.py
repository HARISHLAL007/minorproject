import os
from playwright.sync_api import sync_playwright
import time

def capture_screenshots():
    pics_dir = "d:/minorproject/pics"
    if not os.path.exists(pics_dir):
        os.makedirs(pics_dir)
        
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={'width': 1920, 'height': 1080})
        
        # 1. Landing Page
        print("Capturing Landing Page")
        page.goto("http://localhost:5173")
        time.sleep(2)
        page.screenshot(path=f"{pics_dir}/01_landing.png")
        
        # 2. Auth Page (Click Get Started)
        try:
            print("Capturing Dashboard")
            page.get_by_text("Try Demo Workspace").click()
        except:
            pass
        
        time.sleep(2)
        page.screenshot(path=f"{pics_dir}/02_dashboard.png")
        
        # Sidebar clicks
        tabs = [
            ("Resume & ATS Parser", "03_resume.png"),
            ("Face Registration", "04_face_registration.png"),
            ("Pre-Verification Check", "05_pre_verify.png"),
            ("AI Interview Arena", "06_interview.png"),
            ("Biometric Diagnostics", "07_biometric_diagnostics.png"),
            ("Integrity Logs", "08_integrity.png"),
            ("Performance Audit", "09_analytics.png")
        ]
        
        for text, filename in tabs:
            try:
                print(f"Capturing {text}")
                page.get_by_text(text).nth(0).click()
                time.sleep(1.5)
                page.screenshot(path=f"{pics_dir}/{filename}")
            except Exception as e:
                print(f"Could not click {text}: {e}")
                
        browser.close()
        print("All screenshots captured!")

if __name__ == "__main__":
    capture_screenshots()
