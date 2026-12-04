from flask import Flask, request, jsonify
import requests

app = Flask(__name__)

itunes_url = "https://itunes.apple.com/search"

@app.route("/api/search", methods=["POST"])
def search():
    query = request.get_data()
    print(query)

    response = requests.get(itunes_url, params={'term': query, 'media': 'music', 'entity': 'album', 'limit': 5, 'country': 'BR'},timeout=5)
    response.raise_for_status()

    data = response.json()

    cleanData = []
    for item in data.get('results', []):
        cleanData.append({
            'id': item.get('collectionId'),
            'name': item.get('collectionName'),
            'cover': item.get('artworkUrl60'),
            'realease': item.get('releaseDate'),
            'trackCount': item.get('trackCount')
            })
    
    return jsonify(cleanData)

if __name__ == "__main__":
    app.run(debug=True, port=5000)