# johncooper2.com

Source for my portfolio site, live at **[johncooper2.com](https://johncooper2.com)**.

I'm studying computer networking and cybersecurity at Delgado Community College. This site is where I document what I build and learn: homelab projects, networking tools, and study material, each written up so someone else could follow along.

## What's on the site

- **Portfolio**: projects from my first JavaScript work in 2017 through my current homelab and networking tools
- **Homelab build logs**: step-by-step write-ups of my Proxmox NAS, Pi-hole + Unbound DNS, and Tailscale remote access, with every command broken down and the problems I ran into along the way
- **Study**: interactive guides for networking concepts like the OSI and TCP/IP models
- **Roadmap**: what I've completed so far and what I'm working toward next

## How it's built

- Plain HTML, CSS and JavaScript, with no framework or build step
- Hosted on GitHub Pages
- Custom domain registered through Cloudflare, with DNSSEC, CAA and email-authentication (SPF, DMARC) records

## Running it locally

Clone the repo and open `index.html` in a browser, or serve the folder so relative paths and data files load the same way they do live:

```
git clone https://github.com/john-cooper-2/john-cooper-2.github.io.git
cd john-cooper-2.github.io
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Contact

The best way to reach me is through [LinkedIn](https://www.linkedin.com/in/john-cooper-ii/).
