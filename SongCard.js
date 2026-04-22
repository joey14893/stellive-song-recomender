
class SongCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title');
    const artist = this.getAttribute('artist');
    const link = this.getAttribute('link');
    const videoId = new URL(link).searchParams.get("v");

    this.shadowRoot.innerHTML = `
      <style>
        :host {
            display: block;
            padding: 25px;
            background: #2c2c2e;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            text-align: center;
        }
        h2 {
            font-family: 'Poppins', sans-serif;
            font-size: 2em;
            margin: 0 0 10px 0;
            color: #ff4757;
        }
        p {
            margin: 0 0 20px 0;
            font-family: 'Roboto', sans-serif;
            font-size: 1.2em;
            color: #e0e0e0;
        }
        .video-container {
            position: relative;
            padding-bottom: 56.25%; /* 16:9 */
            height: 0;
            overflow: hidden;
            max-width: 100%;
            background: #000;
            border-radius: 10px;
        }
        .video-container iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
        }
      </style>
      <div>
        <h2>${title}</h2>
        <p>by ${artist}</p>
        <div class="video-container">
            <iframe 
                src="https://www.youtube.com/embed/${videoId}" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        </div>
      </div>
    `;
  }
}

customElements.define('song-card', SongCard);
