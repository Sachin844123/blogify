# Blogify - Modern Blog Website

A responsive, interactive blog website built with vanilla HTML, CSS, and JavaScript. Features a clean design, real-time search, category filtering, and a comment system.

## 🚀 Features

- **Responsive Design**: Mobile-first approach that works seamlessly across all devices
- **Real-time Search**: Filter blog posts by title or content instantly
- **Category Filtering**: Browse posts by Technology, Design, Lifestyle, or Business
- **Single Page Application**: Smooth navigation without page reloads
- **Interactive Comments**: Client-side comment system for each blog post
- **Social Sharing**: Share posts on Facebook, Twitter, and LinkedIn
- **40 Sample Posts**: Includes 40 pre-written blog posts across 4 categories
- **Modern UI**: Clean, professional design with smooth animations

## 📁 Project Structure

```
blog-website/
├── index.html      # Main HTML file with blog structure
├── styles.css      # Complete CSS styling and responsive design
├── script.js       # JavaScript functionality and blog data
└── README.md       # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icons for UI elements
- **Unsplash API**: High-quality images for blog posts

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. **Clone or Download** the project files to your local machine

2. **Open the Project**
   - Navigate to the project folder
   - Open `index.html` in your web browser
   - Or use a local server for better development experience

### Local Development Server (Optional)

If you prefer to run a local server:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx http-server

# Then open http://localhost:8000 in your browser
```

## 📱 Usage

### Navigation
- Use the header navigation to switch between sections
- Mobile users can tap the hamburger menu for navigation

### Reading Posts
- Browse posts on the Home page
- Click "Read More" to view full post content
- Use the search bar to find specific posts
- Filter by categories using the Categories section

### Interacting with Posts
- Leave comments on individual posts
- Share posts using social media buttons
- Navigate back to the main blog listing

### Contact
- Use the contact form to send messages
- Form includes validation and success notifications

## 🎨 Customization

### Adding New Posts

To add new blog posts, modify the `blogPosts` array in `script.js`:

```javascript
{
    title: "Your Post Title",
    date: "Month DD, YYYY",
    readTime: "X min read",
    category: "technology", // technology, design, lifestyle, or business
    image: "https://your-image-url.jpg",
    preview: "Short preview text...",
    content: "Full post content here..."
}
```

### Styling Changes

Modify `styles.css` to customize:
- Color scheme (update CSS custom properties)
- Layout and spacing
- Typography
- Animations and transitions

### Categories

Current categories:
- Technology
- Design
- Lifestyle
- Business

Add new categories by updating the category filter logic in `script.js`.

## 📊 Features in Detail

### Search Functionality
- Real-time filtering as you type
- Searches both post titles and content
- Case-insensitive matching
- Works with both static and dynamic posts

### Comment System
- Client-side storage (persists during session)
- Form validation
- Success/error notifications
- Comments display with timestamps

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Flexible grid layouts
- Touch-friendly interactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Images**: Sourced from [Unsplash](https://unsplash.com)
- **Icons**: [Font Awesome](https://fontawesome.com)
- **Inspiration**: Modern blog design trends

---

**Built with ❤️ for learning and demonstration purposes**