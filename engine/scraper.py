import requests
from bs4 import BeautifulSoup

def scrape_books(url):
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')

    books = []
    for item in soup.select('.book-item'):  # adjust selector based on site
        title = item.select_one('.title').get_text(strip=True)
        author = item.select_one('.author').get_text(strip=True)
        description = item.select_one('.description').get_text(strip=True)
        books.append({
            "title": title,
            "author": author,
            "description": description
        })
    return books