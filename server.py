#!/usr/bin/env python3
"""
Simple HTTP server for GAG Recipes website
Solves CORS issues when running locally
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()

    def guess_type(self, path):
        """Override to set correct MIME types"""
        mimetype, encoding = super().guess_type(path)
        
        # Fix MIME types for our files
        if path.endswith('.svg'):
            return 'image/svg+xml'
        elif path.endswith('.json'):
            return 'application/json'
        elif path.endswith('.ico'):
            return 'image/x-icon'
        
        return mimetype, encoding

def main():
    PORT = 8000
    
    # Change to the directory containing this script
    os.chdir(Path(__file__).parent)
    
    print(f"🍪 GAG Recipes Local Server")
    print(f"📁 Serving directory: {os.getcwd()}")
    print(f"🌐 Server starting on port {PORT}")
    print(f"🔗 URL: http://localhost:{PORT}")
    print(f"📱 Test page: http://localhost:{PORT}/logo-test.html")
    print("=" * 50)
    
    try:
        with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
            print(f"✅ Server running at http://localhost:{PORT}")
            print("Press Ctrl+C to stop the server")
            
            # Auto-open browser
            try:
                webbrowser.open(f'http://localhost:{PORT}')
                print("🚀 Browser opened automatically")
            except:
                print("⚠️  Please manually open: http://localhost:{PORT}")
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
        sys.exit(0)
    except OSError as e:
        if e.errno == 10048:  # Port already in use
            print(f"❌ Port {PORT} is already in use")
            print("Try closing other applications or use a different port")
        else:
            print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()