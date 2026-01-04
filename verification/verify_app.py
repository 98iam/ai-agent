from playwright.sync_api import sync_playwright

def verify_pages():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # 1. Verify Home Page
        print("Navigating to Home Page...")
        page.goto("http://localhost:5173")
        page.wait_for_selector("text=Search the web")
        page.screenshot(path="verification/homepage.png")
        print("Captured homepage.png")

        # 2. Verify Search Page (Search functionality)
        print("Navigating to Search Page...")
        # Simulate clicking the search button or navigating directly
        page.goto("http://localhost:5173/search")
        # Wait for the mock answer to load (it has a timeout in the service)
        page.wait_for_selector("text=Solid-state batteries", timeout=5000)
        page.screenshot(path="verification/searchpage.png")
        print("Captured searchpage.png")

        # 3. Verify Labs Page
        print("Navigating to Labs Page...")
        page.goto("http://localhost:5173/labs")
        page.wait_for_selector("text=AI Labs")
        page.screenshot(path="verification/labspage.png")
        print("Captured labspage.png")

        # 4. Verify Login Page
        print("Navigating to Login Page...")
        page.goto("http://localhost:5173/login")
        page.wait_for_selector("text=Welcome back")
        page.screenshot(path="verification/loginpage.png")
        print("Captured loginpage.png")

        browser.close()

if __name__ == "__main__":
    verify_pages()
