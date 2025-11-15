// ===================================
// JAVASCRIPT DOCUMENTATION - BLOGIFY
// ===================================
//
// This file contains all interactive functionality for the Blogify blog website.
//
// TABLE OF CONTENTS:
// 1. Blog Post Data (40 posts with full content)
// 2. Comment Storage (per-post comments)
// 3. DOM Elements Selection
// 4. Dynamic Blog Post Rendering (posts 4-40)
// 5. Navigation Functionality
// 6. Blog Post Display (single post view)
// 7. Comment System
// 8. Search Functionality
// 9. Category Filter
// 10. Contact Form Handler
// 11. Social Share Functionality
// 12. Notification System
// 13. Smooth Scroll
// 14. Animations
//
// KEY FEATURES:
// - Single Page Application (SPA) behavior without page reloads
// - Real-time search and filtering
// - Dynamic content rendering
// - Client-side comment system
// - Form validation
// - Responsive mobile menu
// - Smooth transitions and animations

// ===================================
// BLOG POST DATA
// ===================================

// ===================================
// BLOG POST DATA
// ===================================

/*
   Blog Posts Object:
   Contains all 40 blog posts with complete content.
   
   Structure:
   - title: Post headline
   - date: Publication date
   - readTime: Estimated reading time
   - category: Technology, Design, Lifestyle, or Business
   - image: Featured image URL (from Unsplash)
   - preview: Short description for card display
   - body: Full HTML content of the article
   
   Posts 1-3: Rendered in HTML for SEO and initial load
   Posts 4-40: Dynamically rendered by JavaScript
   
   In a production app, this would come from a database/API
*/
// Full blog post content for each article
const blogPosts = {
    1: {
        title: "The Future of Web Development in 2025",
        date: "January 15, 2025",
        readTime: "5 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop",
        preview: "Explore the cutting-edge technologies and frameworks that are shaping the future of web development.",
        body: `
            <p>The world of web development is evolving at an unprecedented pace. As we enter 2025, new technologies and methodologies are revolutionizing how we build digital experiences.</p>
            
            <p>Artificial Intelligence is no longer just a buzzword—it's becoming an integral part of the development workflow. AI-powered code completion, automated testing, and intelligent debugging tools are helping developers write better code faster than ever before.</p>
            
            <p>Serverless architectures continue to gain momentum, allowing developers to focus on writing code without worrying about infrastructure management. This paradigm shift is making web applications more scalable and cost-effective.</p>
            
            <p>WebAssembly is opening new possibilities for performance-critical applications in the browser. Languages like Rust and Go can now compile to WebAssembly, bringing near-native performance to web applications.</p>
            
            <p>The rise of edge computing is changing how we think about content delivery and application performance. By processing data closer to users, we can create faster, more responsive applications.</p>
            
            <p>Progressive Web Apps (PWAs) are bridging the gap between web and native applications, offering offline capabilities, push notifications, and improved performance. The future of web development is exciting, and staying updated with these trends is crucial for every developer.</p>
        `
    },
    2: {
        title: "Mastering Modern UI/UX Design Principles",
        date: "February 2, 2025",
        readTime: "7 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
        preview: "Learn the essential principles of creating beautiful, user-friendly interfaces.",
        body: `
            <p>Great design is invisible. When users interact with a well-designed interface, they shouldn't think about the design—they should simply accomplish their goals effortlessly.</p>
            
            <p>Color theory plays a crucial role in creating emotional connections with users. Understanding complementary colors, color psychology, and accessibility ensures your designs are both beautiful and functional. Always maintain sufficient contrast ratios for readability.</p>
            
            <p>Typography is more than just choosing a pretty font. It's about hierarchy, readability, and conveying the right tone. Use font sizes, weights, and spacing strategically to guide users through your content.</p>
            
            <p>White space (or negative space) is a powerful design tool. It's not wasted space—it's breathing room that makes your content digestible and your interface less cluttered. Don't be afraid of emptiness.</p>
            
            <p>Consistency is key to building user trust and reducing cognitive load. Establish design patterns and stick to them throughout your application. This includes consistent button styles, spacing, colors, and interaction patterns.</p>
            
            <p>Accessibility should never be an afterthought. Design with inclusivity in mind from the start. Use semantic HTML, provide alt text for images, ensure keyboard navigation works properly, and test with screen readers. Good design is accessible design.</p>
            
            <p>User testing is invaluable. Your assumptions about how users interact with your design may be wrong. Conduct usability tests, gather feedback, and iterate based on real user behavior.</p>
        `
    },
    3: {
        title: "10 Productivity Hacks for Remote Workers",
        date: "February 20, 2025",
        readTime: "6 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
        preview: "Working from home? Discover proven strategies to boost your productivity.",
        body: `
            <p>Remote work offers incredible flexibility, but it also comes with unique challenges. Here are ten proven strategies to maximize your productivity while working from home.</p>
            
            <p><strong>1. Create a Dedicated Workspace:</strong> Separate your work environment from your living space. Even a small corner can serve as your "office" and help you maintain work-life boundaries.</p>
            
            <p><strong>2. Establish a Routine:</strong> Start and end your workday at consistent times. Morning routines signal to your brain that it's time to focus, improving your mental preparedness.</p>
            
            <p><strong>3. Use the Pomodoro Technique:</strong> Work in focused 25-minute intervals followed by 5-minute breaks. This prevents burnout and maintains high concentration levels throughout the day.</p>
            
            <p><strong>4. Minimize Distractions:</strong> Turn off non-essential notifications, use website blockers during focus time, and communicate your work hours to family members or roommates.</p>
            
            <p><strong>5. Take Regular Breaks:</strong> Step away from your computer every hour. Stretch, walk around, or do quick exercises to maintain physical and mental well-being.</p>
            
            <p><strong>6. Invest in Good Equipment:</strong> A comfortable chair, proper desk height, good lighting, and a quality headset can significantly improve your work experience and productivity.</p>
            
            <p><strong>7. Over-communicate:</strong> In remote settings, clear communication is crucial. Use video calls for complex discussions, document decisions, and provide regular updates to your team.</p>
            
            <p><strong>8. Set Boundaries:</strong> Learn to say no to work requests outside your designated hours. Protect your personal time to prevent burnout.</p>
            
            <p><strong>9. Stay Connected:</strong> Combat isolation by scheduling virtual coffee chats with colleagues, participating in online communities, and maintaining social connections.</p>
            
            <p><strong>10. End Your Day Properly:</strong> Create a shutdown ritual—review tomorrow's tasks, tidy your workspace, and mentally transition out of work mode. This helps you relax and recharge.</p>
        `
    },
    4: {
        title: "Building Scalable Microservices Architecture",
        date: "March 5, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
        preview: "Learn how to design and implement microservices that scale with your business needs.",
        body: `
            <p>Microservices architecture has become the gold standard for building scalable, maintainable applications. This approach breaks down monolithic applications into smaller, independent services that can be developed, deployed, and scaled independently.</p>
            
            <p>The key to successful microservices is defining clear boundaries between services. Each service should have a single responsibility and own its data. This separation allows teams to work independently and deploy changes without affecting other parts of the system.</p>
            
            <p>Communication between services is critical. Use lightweight protocols like REST or gRPC for synchronous communication, and message queues for asynchronous operations. This ensures your services remain loosely coupled.</p>
            
            <p>Implementing proper monitoring and logging is essential. Distributed tracing tools help you understand how requests flow through your system and identify bottlenecks quickly.</p>
        `
    },
    5: {
        title: "The Art of Minimalist Design",
        date: "March 12, 2025",
        readTime: "5 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=600&h=400&fit=crop",
        preview: "Discover how less can be more when it comes to creating impactful user experiences.",
        body: `
            <p>Minimalist design is not about removing features—it's about removing distractions. Every element should serve a purpose and contribute to the user's goals.</p>
            
            <p>Start with content-first design. What information do users need? How can you present it in the clearest way possible? Strip away everything that doesn't support these core objectives.</p>
            
            <p>Use whitespace strategically to create visual hierarchy and guide the user's eye. The space between elements is just as important as the elements themselves.</p>
            
            <p>Choose a limited color palette—typically 2-3 primary colors. This creates visual consistency and makes your design more memorable.</p>
        `
    },
    6: {
        title: "Morning Routines of Successful Entrepreneurs",
        date: "March 18, 2025",
        readTime: "6 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=600&h=400&fit=crop",
        preview: "Learn the habits that top entrepreneurs use to start their day with intention and energy.",
        body: `
            <p>How you start your morning sets the tone for your entire day. Successful entrepreneurs understand this and have developed powerful morning routines.</p>
            
            <p>Many start with meditation or mindfulness practices. Just 10 minutes of quiet reflection can reduce stress and improve focus throughout the day.</p>
            
            <p>Physical exercise is another common thread. Whether it's a run, yoga, or strength training, moving your body early boosts energy and mental clarity.</p>
            
            <p>Reading is a habit shared by many successful people. Dedicate 30 minutes to learning something new each morning—it compounds over time.</p>
        `
    },
    7: {
        title: "Cybersecurity Best Practices for 2025",
        date: "March 25, 2025",
        readTime: "7 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
        preview: "Protect your applications and data with these essential security strategies.",
        body: `
            <p>Security is no longer optional—it's a fundamental requirement for any application. As cyber threats evolve, so must our defense strategies.</p>
            
            <p>Implement zero-trust architecture. Never assume trust based on network location. Verify every request, encrypt all data in transit and at rest.</p>
            
            <p>Use multi-factor authentication everywhere. Passwords alone are not enough. Add an additional layer of verification to protect user accounts.</p>
            
            <p>Keep all dependencies updated. Vulnerabilities in third-party packages are a common attack vector. Regular updates are your first line of defense.</p>
        `
    },
    8: {
        title: "Creating Engaging Data Visualizations",
        date: "April 1, 2025",
        readTime: "6 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        preview: "Transform complex data into beautiful, understandable visual stories.",
        body: `
            <p>Data visualization is the art and science of presenting information in a visual format that reveals patterns, trends, and insights.</p>
            
            <p>Choose the right chart type for your data. Line charts for trends over time, bar charts for comparisons, pie charts for proportions (use sparingly).</p>
            
            <p>Keep it simple. Don't overwhelm viewers with too much information. Focus on one key message per visualization.</p>
            
            <p>Use color purposefully. Highlight important data points, use consistent color schemes, and ensure accessibility for colorblind users.</p>
        `
    },
    9: {
        title: "Digital Detox: Reclaiming Your Time",
        date: "April 8, 2025",
        readTime: "5 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
        preview: "Learn strategies to reduce screen time and improve your mental well-being.",
        body: `
            <p>Our devices are designed to be addictive. Breaking free requires intentional strategies and commitment to change.</p>
            
            <p>Start with awareness. Track your screen time for a week. You might be surprised by how much time you're actually spending on your devices.</p>
            
            <p>Create phone-free zones. Designate areas like the bedroom or dining table as device-free spaces to improve sleep and relationships.</p>
            
            <p>Use app blockers during focus time. Tools like Freedom or Forest can help you stay on task by blocking distracting apps and websites.</p>
        `
    },
    10: {
        title: "Starting Your First Business: A Complete Guide",
        date: "April 15, 2025",
        readTime: "10 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
        preview: "Everything you need to know to launch your entrepreneurial journey successfully.",
        body: `
            <p>Starting a business is one of the most exciting and challenging endeavors you can undertake. This guide will walk you through the essential steps.</p>
            
            <p><strong>1. Validate Your Idea:</strong> Before investing time and money, make sure people actually want what you're offering. Talk to potential customers, run surveys, create a minimum viable product.</p>
            
            <p><strong>2. Create a Business Plan:</strong> Document your vision, target market, revenue model, and financial projections. This will be your roadmap and help secure funding if needed.</p>
            
            <p><strong>3. Handle Legal Requirements:</strong> Register your business, get necessary licenses, understand tax obligations. Don't skip this step—it protects you and your business.</p>
            
            <p><strong>4. Build Your Brand:</strong> Your brand is more than a logo. It's the entire experience customers have with your business. Be consistent and authentic.</p>
            
            <p><strong>5. Focus on Marketing:</strong> The best product won't succeed without customers. Develop a marketing strategy that reaches your target audience where they are.</p>
        `
    },
    11: {
        title: "Machine Learning for Beginners",
        date: "April 22, 2025",
        readTime: "9 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=400&fit=crop",
        preview: "Demystifying AI and machine learning concepts for aspiring developers.",
        body: `
            <p>Machine learning might seem intimidating, but the core concepts are more accessible than you think. Let's break down the fundamentals.</p>
            
            <p>At its core, machine learning is about teaching computers to learn from data rather than explicit programming. Instead of writing rules, we provide examples.</p>
            
            <p>There are three main types: supervised learning (labeled data), unsupervised learning (finding patterns), and reinforcement learning (learning through trial and error).</p>
            
            <p>Start with Python and libraries like scikit-learn. You don't need a PhD to build your first model. Focus on understanding the problem you're solving.</p>
        `
    },
    12: {
        title: "Color Psychology in Brand Design",
        date: "April 29, 2025",
        readTime: "6 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=400&fit=crop",
        preview: "How colors influence emotions and drive consumer behavior in branding.",
        body: `
            <p>Colors are powerful tools that evoke emotions and shape perceptions. Understanding color psychology can transform your brand design.</p>
            
            <p>Blue conveys trust and professionalism—it's why so many tech and finance companies use it. Red creates urgency and excitement, perfect for calls-to-action.</p>
            
            <p>Green represents growth, health, and nature. Yellow brings optimism and warmth. Purple suggests luxury and creativity.</p>
            
            <p>Cultural context matters. Colors have different meanings in different cultures. Always research your target audience before finalizing your palette.</p>
        `
    },
    13: {
        title: "Financial Planning for Freelancers",
        date: "May 6, 2025",
        readTime: "8 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
        preview: "Master your finances and build a sustainable freelance career.",
        body: `
            <p>Freelancing offers freedom, but it also requires financial discipline. Here's how to manage your money effectively as a freelancer.</p>
            
            <p><strong>Separate Business and Personal Finances:</strong> Open a dedicated business bank account. This simplifies accounting and tax preparation.</p>
            
            <p><strong>Build an Emergency Fund:</strong> Aim for 6-12 months of expenses. Freelance income fluctuates, and this buffer provides peace of mind.</p>
            
            <p><strong>Track Everything:</strong> Use accounting software like QuickBooks or Wave. Know exactly where your money is coming from and going to.</p>
            
            <p><strong>Set Aside Tax Money:</strong> Put 25-30% of each payment aside for taxes. Don't get caught off guard when tax season arrives.</p>
        `
    },
    14: {
        title: "The Science of Better Sleep",
        date: "May 13, 2025",
        readTime: "7 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&h=400&fit=crop",
        preview: "Evidence-based strategies to improve sleep quality and wake up refreshed.",
        body: `
            <p>Quality sleep is foundational to health, productivity, and happiness. Yet many of us struggle to get enough. Science offers solutions.</p>
            
            <p><strong>Maintain a Consistent Schedule:</strong> Go to bed and wake up at the same time every day, even weekends. This regulates your circadian rhythm.</p>
            
            <p><strong>Optimize Your Environment:</strong> Keep your bedroom cool (65-68°F), dark, and quiet. Invest in blackout curtains and white noise if needed.</p>
            
            <p><strong>Limit Screen Time:</strong> Blue light suppresses melatonin. Turn off screens 1-2 hours before bed or use blue light filters.</p>
            
            <p><strong>Watch Your Diet:</strong> Avoid caffeine after 2 PM, limit alcohol, don't eat large meals close to bedtime.</p>
        `
    },
    15: {
        title: "Cloud Computing: AWS vs Azure vs Google Cloud",
        date: "May 20, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
        preview: "Compare the top cloud platforms to choose the right one for your project.",
        body: `
            <p>Choosing a cloud provider is a critical decision. Let's compare the big three: AWS, Azure, and Google Cloud.</p>
            
            <p><strong>AWS (Amazon Web Services):</strong> The market leader with the most comprehensive service offerings. Best for startups and companies needing extensive services.</p>
            
            <p><strong>Azure (Microsoft):</strong> Excellent for enterprises already using Microsoft products. Strong integration with Windows Server, Active Directory, and Office 365.</p>
            
            <p><strong>Google Cloud:</strong> Leading in AI/ML and data analytics. Great for companies focused on big data and machine learning applications.</p>
            
            <p>Consider pricing, regional availability, specific services you need, and existing team expertise when making your choice.</p>
        `
    },
    16: {
        title: "Typography: The Silent Designer",
        date: "May 27, 2025",
        readTime: "6 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1509549649946-f21e0b37dcbf?w=600&h=400&fit=crop",
        preview: "Master the art of typography to create more effective and beautiful designs.",
        body: `
            <p>Typography is often overlooked, yet it's one of the most powerful tools in a designer's arsenal. Good typography is invisible; bad typography is everywhere.</p>
            
            <p><strong>Hierarchy is Everything:</strong> Use size, weight, and spacing to guide readers through your content. Most important information should be largest and boldest.</p>
            
            <p><strong>Limit Font Families:</strong> Stick to 2-3 fonts maximum. More creates visual chaos. Choose fonts that complement each other.</p>
            
            <p><strong>Mind Your Line Length:</strong> Optimal reading length is 50-75 characters per line. Too long exhausts the eye; too short disrupts rhythm.</p>
            
            <p><strong>Consider Line Height:</strong> Aim for 1.4-1.6 times the font size. Proper spacing improves readability dramatically.</p>
        `
    },
    17: {
        title: "Building a Personal Brand on LinkedIn",
        date: "June 3, 2025",
        readTime: "7 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=600&h=400&fit=crop",
        preview: "Leverage LinkedIn to grow your professional network and opportunities.",
        body: `
            <p>LinkedIn is the most powerful platform for professional networking. Here's how to build a strong personal brand.</p>
            
            <p><strong>Optimize Your Profile:</strong> Use a professional photo, write a compelling headline, craft a summary that tells your story. Make it easy for people to understand what you do.</p>
            
            <p><strong>Share Valuable Content:</strong> Post regularly about your industry, share insights, comment on others' posts. Consistency builds visibility.</p>
            
            <p><strong>Engage Authentically:</strong> Don't just broadcast. Have real conversations. Respond to comments, thank people for sharing, build relationships.</p>
            
            <p><strong>Showcase Your Work:</strong> Use the featured section to highlight your best projects, articles, or achievements. Let your work speak for itself.</p>
        `
    },
    18: {
        title: "Meditation for Busy Professionals",
        date: "June 10, 2025",
        readTime: "5 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
        preview: "Find calm and clarity even with a packed schedule through simple meditation practices.",
        body: `
            <p>You don't need hours to meditate. Even a few minutes can significantly reduce stress and improve focus.</p>
            
            <p><strong>Start Small:</strong> Begin with just 2-3 minutes daily. Consistency matters more than duration. Gradually increase as it becomes a habit.</p>
            
            <p><strong>Try Breathing Exercises:</strong> Box breathing (4-4-4-4: inhale-hold-exhale-hold) activates your parasympathetic nervous system, reducing stress instantly.</p>
            
            <p><strong>Use Apps:</strong> Headspace, Calm, or Insight Timer offer guided meditations for busy schedules. Perfect for beginners.</p>
            
            <p><strong>Meditate During Commute:</strong> Turn travel time into mindfulness time. Close your eyes (if you're not driving!) and focus on your breath.</p>
        `
    },
    19: {
        title: "DevOps Culture and Practices",
        date: "June 17, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=400&fit=crop",
        preview: "Transform your development process with DevOps principles and automation.",
        body: `
            <p>DevOps is not just tools—it's a cultural shift that breaks down silos between development and operations teams.</p>
            
            <p><strong>Continuous Integration/Continuous Deployment (CI/CD):</strong> Automate testing and deployment. This allows teams to ship features faster and more reliably.</p>
            
            <p><strong>Infrastructure as Code:</strong> Manage infrastructure using version-controlled code. Tools like Terraform and CloudFormation make this possible.</p>
            
            <p><strong>Monitoring and Logging:</strong> You can't improve what you don't measure. Implement comprehensive monitoring to catch issues before users do.</p>
            
            <p><strong>Foster Collaboration:</strong> Break down barriers between teams. Shared responsibility leads to better outcomes.</p>
        `
    },
    20: {
        title: "Scaling Your Startup: Lessons from the Trenches",
        date: "June 24, 2025",
        readTime: "9 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
        preview: "Real-world insights on growing your startup from early stage to scale.",
        body: `
            <p>Scaling a startup is fundamentally different from starting one. Here are lessons learned from successful founders.</p>
            
            <p><strong>Hire for Culture and Potential:</strong> Skills can be taught; attitude and culture fit cannot. Your early hires define your company culture.</p>
            
            <p><strong>Focus on Unit Economics:</strong> Before scaling, ensure your business model works at a small scale. Scaling a broken model just loses money faster.</p>
            
            <p><strong>Build Systems Early:</strong> Document processes, create standard operating procedures. What works with 10 people breaks with 50.</p>
            
            <p><strong>Don't Scale Too Fast:</strong> Premature scaling kills more startups than slow growth. Grow sustainably based on metrics and market demand.</p>
            
            <p><strong>Maintain Your Vision:</strong> As you grow, it's easy to lose sight of why you started. Keep your mission front and center in every decision.</p>
        `
    },
    21: {
        title: "React vs Vue vs Angular: Choosing the Right Framework",
        date: "July 1, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
        preview: "A comprehensive comparison of the top JavaScript frameworks to help you make the right choice.",
        body: `
            <p>Choosing the right JavaScript framework can significantly impact your project's success. Let's compare the big three.</p>
            
            <p><strong>React:</strong> Facebook's library (not technically a framework) with a massive ecosystem. Perfect for building SPAs with reusable components. Virtual DOM ensures great performance. Steep learning curve but huge community support.</p>
            
            <p><strong>Vue:</strong> Progressive framework that's easy to learn and integrate. Great documentation, gentle learning curve. Excellent for both small and large projects. Growing community but smaller than React.</p>
            
            <p><strong>Angular:</strong> Google's full-featured framework with everything built-in. TypeScript by default, great for enterprise applications. Steepest learning curve but most opinionated structure.</p>
            
            <p>Choose React for flexibility and ecosystem, Vue for ease of use and progressive enhancement, Angular for enterprise-grade applications with strict structure.</p>
        `
    },
    22: {
        title: "Responsive Web Design Patterns",
        date: "July 8, 2025",
        readTime: "7 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&h=400&fit=crop",
        preview: "Master the essential patterns for creating websites that look great on any device.",
        body: `
            <p>Responsive design is no longer optional—it's essential. Here are the key patterns every designer should know.</p>
            
            <p><strong>Fluid Grids:</strong> Use percentages instead of fixed pixels. Your layout adapts smoothly to any screen size. CSS Grid and Flexbox make this easier than ever.</p>
            
            <p><strong>Flexible Images:</strong> Set max-width: 100% to ensure images scale with their containers. Use srcset for serving different image sizes based on screen resolution.</p>
            
            <p><strong>Mobile-First Approach:</strong> Start designing for mobile, then enhance for larger screens. This ensures your core experience works on all devices.</p>
            
            <p><strong>Breakpoints:</strong> Choose breakpoints based on content, not devices. Common breakpoints: 480px, 768px, 1024px, 1200px.</p>
        `
    },
    23: {
        title: "Building Healthy Habits That Stick",
        date: "July 15, 2025",
        readTime: "6 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
        preview: "Science-backed strategies to create lasting positive changes in your life.",
        body: `
            <p>Building habits is about systems, not motivation. Here's how to create habits that actually last.</p>
            
            <p><strong>Start Ridiculously Small:</strong> Want to exercise daily? Start with 2 push-ups. The goal is consistency, not intensity. Small wins build momentum.</p>
            
            <p><strong>Stack Your Habits:</strong> Attach new habits to existing ones. After I pour my coffee, I will meditate for 2 minutes. Anchoring works.</p>
            
            <p><strong>Make It Obvious:</strong> Visibility increases action. Put your running shoes by the door. Prep your gym clothes the night before.</p>
            
            <p><strong>Track Your Progress:</strong> Use a habit tracker. Seeing your streak builds motivation. Don't break the chain.</p>
            
            <p><strong>Focus on Identity:</strong> Don't just run—become a runner. Identity-based habits are more sustainable than outcome-based ones.</p>
        `
    },
    24: {
        title: "Content Marketing Strategies That Work",
        date: "July 22, 2025",
        readTime: "8 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        preview: "Learn how to create content that attracts, engages, and converts your target audience.",
        body: `
            <p>Content marketing is about providing value, not pushing sales. Here's how to do it right.</p>
            
            <p><strong>Know Your Audience:</strong> Create detailed buyer personas. Understand their pain points, goals, and where they spend time online.</p>
            
            <p><strong>Quality Over Quantity:</strong> One exceptional article beats ten mediocre ones. Deep, researched content ranks better and builds authority.</p>
            
            <p><strong>Optimize for SEO:</strong> Use keyword research, optimize titles and meta descriptions, build internal links. Make it easy for people to find your content.</p>
            
            <p><strong>Diversify Content Types:</strong> Blog posts, videos, podcasts, infographics—different formats reach different people. Repurpose content across channels.</p>
            
            <p><strong>Measure and Iterate:</strong> Track metrics that matter: engagement, conversions, not just traffic. Use data to improve your strategy.</p>
        `
    },
    25: {
        title: "Docker and Containerization Explained",
        date: "July 29, 2025",
        readTime: "9 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=600&h=400&fit=crop",
        preview: "Understand containers and how Docker revolutionizes application deployment.",
        body: `
            <p>Docker has transformed how we build, ship, and run applications. Let's demystify containerization.</p>
            
            <p><strong>What Are Containers?</strong> Lightweight, standalone packages that include everything needed to run an application: code, runtime, libraries, dependencies.</p>
            
            <p><strong>Benefits:</strong> Consistency across environments (no more "works on my machine"), faster deployment, better resource utilization than VMs, easier scaling.</p>
            
            <p><strong>Docker Basics:</strong> Images are blueprints, containers are running instances. Dockerfile defines how to build an image. Docker Compose manages multi-container applications.</p>
            
            <p><strong>Best Practices:</strong> Keep images small, use official base images, don't run as root, use .dockerignore, leverage layer caching.</p>
        `
    },
    26: {
        title: "Mastering Figma for UI Design",
        date: "August 5, 2025",
        readTime: "7 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop",
        preview: "Learn professional workflows and advanced techniques in Figma.",
        body: `
            <p>Figma has become the industry standard for UI design. Here's how to use it like a pro.</p>
            
            <p><strong>Master Components:</strong> Create reusable components with variants. This ensures consistency and speeds up your workflow dramatically.</p>
            
            <p><strong>Auto Layout:</strong> Build responsive designs that adapt automatically. It's like Flexbox for design—learn it, love it.</p>
            
            <p><strong>Design Systems:</strong> Build a library of colors, typography, spacing, and components. Share across projects for brand consistency.</p>
            
            <p><strong>Prototyping:</strong> Create interactive prototypes with smart animate. Test user flows before writing code. Share with stakeholders for feedback.</p>
            
            <p><strong>Plugins:</strong> Extend Figma's capabilities. Unsplash for images, Iconify for icons, Content Reel for dummy data.</p>
        `
    },
    27: {
        title: "The Art of Deep Work",
        date: "August 12, 2025",
        readTime: "8 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop",
        preview: "Learn to focus intensely and produce high-quality work in a distracted world.",
        body: `
            <p>Deep work is the ability to focus without distraction on cognitively demanding tasks. It's becoming increasingly rare and valuable.</p>
            
            <p><strong>Schedule Deep Work:</strong> Block time for focused work. Treat these blocks as non-negotiable appointments. Start with 90-minute sessions.</p>
            
            <p><strong>Eliminate Distractions:</strong> Turn off notifications, close email, use website blockers. Create an environment that supports focus.</p>
            
            <p><strong>Build Rituals:</strong> Same time, same place, same routine. Your brain learns to enter focus mode automatically.</p>
            
            <p><strong>Embrace Boredom:</strong> Don't reach for your phone during downtime. Train your brain to resist distraction. Boredom builds focus capacity.</p>
            
            <p><strong>Shutdown Ritual:</strong> End your workday completely. Review what you accomplished, plan tomorrow, then truly disconnect.</p>
        `
    },
    28: {
        title: "Email Marketing That Converts",
        date: "August 19, 2025",
        readTime: "7 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&h=400&fit=crop",
        preview: "Build an email list and create campaigns that drive real results.",
        body: `
            <p>Email marketing delivers the highest ROI of any digital marketing channel. Here's how to do it effectively.</p>
            
            <p><strong>Build Your List Organically:</strong> Offer value upfront—lead magnets, free courses, exclusive content. Never buy lists. Quality over quantity.</p>
            
            <p><strong>Segment Your Audience:</strong> Send targeted messages based on behavior, interests, purchase history. Relevant emails get opened and clicked.</p>
            
            <p><strong>Write Compelling Subject Lines:</strong> Keep it under 50 characters, create curiosity, be specific. Test different approaches with A/B testing.</p>
            
            <p><strong>Provide Value:</strong> Don't just sell. Educate, entertain, inspire. Build relationships. Sales will follow.</p>
            
            <p><strong>Optimize for Mobile:</strong> 60% of emails are opened on mobile. Use responsive design, short paragraphs, clear CTAs.</p>
        `
    },
    29: {
        title: "GraphQL vs REST: Making the Right Choice",
        date: "August 26, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
        preview: "Compare API architectures and learn when to use each approach.",
        body: `
            <p>The GraphQL vs REST debate continues. Both have their place—here's how to choose.</p>
            
            <p><strong>REST Advantages:</strong> Simple, well-understood, great caching, stateless. Perfect for public APIs, simple CRUD operations.</p>
            
            <p><strong>GraphQL Advantages:</strong> Request exactly what you need, no over/under-fetching, single endpoint, strong typing. Great for complex, interconnected data.</p>
            
            <p><strong>Use REST When:</strong> You need simple, cacheable endpoints. Your data is straightforward. You want broad tooling support.</p>
            
            <p><strong>Use GraphQL When:</strong> You have complex, nested data. Multiple clients need different data. You want flexible queries without versioning.</p>
            
            <p>Many companies use both—REST for simple operations, GraphQL for complex queries. Choose based on your specific needs.</p>
        `
    },
    30: {
        title: "Dark Mode Design Best Practices",
        date: "September 2, 2025",
        readTime: "6 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=600&h=400&fit=crop",
        preview: "Create beautiful and accessible dark mode interfaces users will love.",
        body: `
            <p>Dark mode is more than inverting colors. Here's how to design it properly.</p>
            
            <p><strong>Don't Use Pure Black:</strong> Use dark grays (#121212, #1E1E1E). Pure black creates eye strain and makes colors look off.</p>
            
            <p><strong>Reduce Contrast:</strong> Dark backgrounds need lower contrast than light. Use muted colors, not bright ones.</p>
            
            <p><strong>Elevation with Color:</strong> In dark mode, use lighter shades for elevated elements instead of shadows. Creates depth without harshness.</p>
            
            <p><strong>Desaturate Colors:</strong> Bright, saturated colors are jarring on dark backgrounds. Reduce saturation by 10-20%.</p>
            
            <p><strong>Test Accessibility:</strong> Ensure sufficient contrast ratios. Use tools like WebAIM's contrast checker.</p>
        `
    },
    31: {
        title: "Mindful Eating: A Guide to Better Nutrition",
        date: "September 9, 2025",
        readTime: "7 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop",
        preview: "Transform your relationship with food through mindful eating practices.",
        body: `
            <p>Mindful eating isn't a diet—it's a way to build a healthier relationship with food.</p>
            
            <p><strong>Eat Without Distractions:</strong> Turn off screens, sit at a table, focus on your food. Notice flavors, textures, aromas.</p>
            
            <p><strong>Listen to Hunger Cues:</strong> Eat when hungry, stop when satisfied (not stuffed). It takes practice to reconnect with natural signals.</p>
            
            <p><strong>Eat Slowly:</strong> Put your fork down between bites. It takes 20 minutes for your brain to register fullness.</p>
            
            <p><strong>No Judgment:</strong> Avoid labeling foods as "good" or "bad." All foods can fit in a balanced diet. Let go of guilt.</p>
            
            <p><strong>Plan Ahead:</strong> When you're hungry isn't the time to decide what to eat. Meal prep prevents impulsive, less nutritious choices.</p>
        `
    },
    32: {
        title: "Building a Sales Funnel That Converts",
        date: "September 16, 2025",
        readTime: "9 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        preview: "Design an effective sales funnel that guides prospects to purchase.",
        body: `
            <p>A well-designed sales funnel turns strangers into customers systematically. Here's how to build one.</p>
            
            <p><strong>Awareness Stage:</strong> Attract attention through content marketing, social media, SEO, ads. Cast a wide net with valuable content.</p>
            
            <p><strong>Interest Stage:</strong> Capture leads with lead magnets—ebooks, webinars, free tools. Offer value in exchange for contact info.</p>
            
            <p><strong>Decision Stage:</strong> Nurture leads with email sequences, case studies, testimonials. Build trust and demonstrate value.</p>
            
            <p><strong>Action Stage:</strong> Make buying easy. Clear CTAs, simple checkout, address objections, create urgency (ethically).</p>
            
            <p><strong>Retention:</strong> The funnel doesn't end at purchase. Deliver excellent experience, follow up, encourage referrals. Customer lifetime value matters most.</p>
        `
    },
    33: {
        title: "MongoDB vs PostgreSQL: Database Comparison",
        date: "September 23, 2025",
        readTime: "8 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop",
        preview: "Choose the right database for your project with this detailed comparison.",
        body: `
            <p>MongoDB and PostgreSQL represent different database paradigms. Let's compare them.</p>
            
            <p><strong>MongoDB (NoSQL):</strong> Document-based, flexible schema, horizontal scaling. Great for rapid development, unstructured data, real-time analytics.</p>
            
            <p><strong>PostgreSQL (SQL):</strong> Relational, ACID compliant, powerful querying. Excellent for complex queries, data integrity, transactions.</p>
            
            <p><strong>Use MongoDB When:</strong> Schema changes frequently, you need horizontal scaling, working with JSON-like data, prioritizing speed over strict consistency.</p>
            
            <p><strong>Use PostgreSQL When:</strong> Data has clear relationships, you need ACID guarantees, complex queries and joins are common, data integrity is critical.</p>
            
            <p>Many modern apps use both—PostgreSQL for transactional data, MongoDB for analytics or caching. Choose based on your data structure and requirements.</p>
        `
    },
    34: {
        title: "Animation in Web Design: When and How",
        date: "September 30, 2025",
        readTime: "7 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop",
        preview: "Learn to use animations effectively without overwhelming users.",
        body: `
            <p>Animations can enhance user experience—or ruin it. Here's how to use them wisely.</p>
            
            <p><strong>Purpose Over Flash:</strong> Every animation should serve a purpose: guide attention, provide feedback, show relationships, add delight.</p>
            
            <p><strong>Timing Matters:</strong> 200-500ms for most UI animations. Too fast feels jarring, too slow feels sluggish. Test to find the sweet spot.</p>
            
            <p><strong>Easing Functions:</strong> Avoid linear animations—they feel robotic. Use ease-in-out for most cases, mimics natural motion.</p>
            
            <p><strong>Respect Preferences:</strong> Honor prefers-reduced-motion. Some users find animations distracting or nauseating. Provide alternatives.</p>
            
            <p><strong>Performance:</strong> Animate transform and opacity only for best performance. Avoid animating layout properties.</p>
        `
    },
    35: {
        title: "Time Management for Maximum Productivity",
        date: "October 7, 2025",
        readTime: "8 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
        preview: "Master your time with proven strategies and frameworks.",
        body: `
            <p>Time is your most valuable resource. Here's how to use it wisely.</p>
            
            <p><strong>Time Blocking:</strong> Assign specific tasks to specific time blocks. Treat them as appointments. This prevents decision fatigue throughout the day.</p>
            
            <p><strong>The 2-Minute Rule:</strong> If it takes less than 2 minutes, do it now. Prevents small tasks from piling up into overwhelming to-do lists.</p>
            
            <p><strong>Eat the Frog:</strong> Do your hardest task first. Everything else feels easier. Builds momentum and prevents procrastination.</p>
            
            <p><strong>Batch Similar Tasks:</strong> Group emails, calls, admin work. Context switching kills productivity. Stay in one mode longer.</p>
            
            <p><strong>Weekly Review:</strong> Reflect on what worked, what didn't. Adjust your systems. Continuous improvement compounds over time.</p>
        `
    },
    36: {
        title: "Customer Retention Strategies That Work",
        date: "October 14, 2025",
        readTime: "8 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop",
        preview: "Keep customers coming back and increase lifetime value.",
        body: `
            <p>Acquiring customers is expensive. Retaining them is profitable. Here's how to build loyalty.</p>
            
            <p><strong>Deliver Exceptional Service:</strong> Exceed expectations consistently. One great experience creates word-of-mouth marketing worth thousands in ads.</p>
            
            <p><strong>Personalization:</strong> Use customer data to tailor experiences. Recommend relevant products, remember preferences, acknowledge history.</p>
            
            <p><strong>Loyalty Programs:</strong> Reward repeat customers. Points, exclusive access, special discounts. Make them feel valued.</p>
            
            <p><strong>Regular Communication:</strong> Stay top-of-mind without being annoying. Share useful content, updates, exclusive offers.</p>
            
            <p><strong>Ask for Feedback:</strong> Show you care about their opinion. Act on feedback. Close the loop—let them know what changed because of them.</p>
        `
    },
    37: {
        title: "Testing in JavaScript: Jest and Testing Library",
        date: "October 21, 2025",
        readTime: "9 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop",
        preview: "Write effective tests that give you confidence in your code.",
        body: `
            <p>Testing isn't optional—it's insurance for your code. Here's how to test effectively.</p>
            
            <p><strong>Unit Tests:</strong> Test individual functions in isolation. Fast, focused, easy to debug. Use Jest for most JavaScript testing.</p>
            
            <p><strong>Integration Tests:</strong> Test how components work together. More realistic but slower. Testing Library excels here.</p>
            
            <p><strong>Test Behavior, Not Implementation:</strong> Don't test internal state or implementation details. Test what users see and do.</p>
            
            <p><strong>Write Tests First (TDD):</strong> Define expected behavior before writing code. Leads to better design and fewer bugs.</p>
            
            <p><strong>Coverage Isn't Everything:</strong> 100% coverage doesn't mean bug-free code. Focus on testing critical paths and edge cases.</p>
        `
    },
    38: {
        title: "Grid Systems: The Foundation of Great Design",
        date: "October 28, 2025",
        readTime: "6 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&h=400&fit=crop",
        preview: "Master grid systems to create balanced, professional layouts.",
        body: `
            <p>Grids bring order to chaos. They're the invisible structure behind great design.</p>
            
            <p><strong>The Basics:</strong> Grids divide space into columns and rows. Creates alignment, consistency, and visual harmony. Foundation of responsive design.</p>
            
            <p><strong>12-Column Grid:</strong> Most popular layout. Divides evenly into 2, 3, 4, or 6 columns. Flexible for different screen sizes.</p>
            
            <p><strong>Gutters:</strong> Space between columns. Usually 20-30px. Prevents elements from feeling cramped. Breathing room is crucial.</p>
            
            <p><strong>Breaking the Grid:</strong> Once you know the rules, you can break them intentionally. Creates visual interest while maintaining structure.</p>
            
            <p><strong>CSS Grid vs Flexbox:</strong> CSS Grid for two-dimensional layouts, Flexbox for one-dimensional. Often use both together.</p>
        `
    },
    39: {
        title: "Creating a Sustainable Fitness Routine",
        date: "November 4, 2025",
        readTime: "7 min read",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
        preview: "Build a fitness habit that lasts beyond New Year's resolutions.",
        body: `
            <p>Most fitness programs fail because they're unsustainable. Here's how to create one that sticks.</p>
            
            <p><strong>Start Small:</strong> 10 minutes daily beats 2 hours once a week. Consistency builds habit. Intensity comes later.</p>
            
            <p><strong>Find What You Enjoy:</strong> The best workout is the one you'll do. Don't force yourself to run if you hate it. Try different activities.</p>
            
            <p><strong>Schedule It:</strong> Treat workouts like appointments. Morning works best—fewer excuses, done before life gets busy.</p>
            
            <p><strong>Progressive Overload:</strong> Gradually increase difficulty. Add weight, reps, or time. But slowly—injury kills motivation.</p>
            
            <p><strong>Recovery Matters:</strong> Rest days aren't optional. Sleep, nutrition, and recovery determine results as much as training does.</p>
        `
    },
    40: {
        title: "Personal Branding for Professionals",
        date: "November 11, 2025",
        readTime: "8 min read",
        category: "Business",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
        preview: "Build a strong personal brand that opens doors and creates opportunities.",
        body: `
            <p>Your personal brand is what people say about you when you're not in the room. Here's how to shape it.</p>
            
            <p><strong>Define Your Niche:</strong> What's your unique value? Who do you serve? Be specific. "Marketing expert" is vague. "B2B SaaS growth marketer" is clear.</p>
            
            <p><strong>Be Consistent:</strong> Same message, same values, same quality across all platforms. Consistency builds recognition and trust.</p>
            
            <p><strong>Provide Value First:</strong> Share knowledge freely. Help others succeed. Generosity builds reputation faster than self-promotion.</p>
            
            <p><strong>Show Your Work:</strong> Document your journey. Share wins AND struggles. Authenticity resonates more than perfection.</p>
            
            <p><strong>Network Genuinely:</strong> Build real relationships, not just connections. Be interested, not just interesting. Give before you ask.</p>
        `
    }
};

// ===================================
// COMMENT STORAGE
// ===================================

// ===================================
// COMMENT STORAGE
// ===================================

/*
   Post Comments Object:
   Stores comments for each blog post.
   
   Structure:
   - Key: Post ID (1-40)
   - Value: Array of comment objects
   
   Each comment contains:
   - name: Commenter's name
   - text: Comment content
   - date: Publication date
   - time: Publication time
   
   In Production:
   - Would use a real database (MongoDB, PostgreSQL, etc.)
   - Would include user authentication
   - Would have moderation features
   - Comments would persist across sessions
   
   Current Implementation:
   - Client-side only (resets on page reload)
   - No authentication required
   - Good for demonstration purposes
*/
// Store comments for each post (in a real app, this would be in a database)
const postComments = {
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [],
    11: [], 12: [], 13: [], 14: [], 15: [], 16: [], 17: [], 18: [], 19: [], 20: [],
    21: [], 22: [], 23: [], 24: [], 25: [], 26: [], 27: [], 28: [], 29: [], 30: [],
    31: [], 32: [], 33: [], 34: [], 35: [], 36: [], 37: [], 38: [], 39: [], 40: []
};

// ===================================
// DOM ELEMENTS
// ===================================

// Wait for DOM to fully load before executing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Blog elements
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    const backBtn = document.getElementById('backBtn');
    const singlePostSection = document.getElementById('singlePost');
    const singlePostContent = document.getElementById('singlePostContent');
    const homeSection = document.getElementById('home');
    
    // Comment elements
    const commentForm = document.getElementById('commentForm');
    const commentsList = document.getElementById('commentsList');
    
    // Search elements
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    
    // Category filter
    const categoryItems = document.querySelectorAll('.category-item');
    
    // Current active post ID
    let currentPostId = null;

    // ===================================
    // DYNAMICALLY ADD BLOG POSTS 4-20
    // ===================================
    
    /**
     * Render additional blog posts dynamically
     */
    function renderAdditionalPosts() {
        const blogGrid = document.getElementById('blogGrid');
        
        // Create blog cards for posts 4-40
        for (let i = 4; i <= 40; i++) {
            const post = blogPosts[i];
            if (!post) continue;
            
            // Create article element
            const article = document.createElement('article');
            article.className = 'blog-card';
            article.setAttribute('data-post-id', i);
            article.setAttribute('data-category', post.category.toLowerCase());
            
            // Build the HTML content
            article.innerHTML = `
                <div class="blog-image">
                    <img src="${post.image}" 
                         alt="${post.title}" 
                         loading="lazy">
                    <span class="category-tag">${post.category}</span>
                </div>
                <div class="blog-content">
                    <h2 class="blog-title">${post.title}</h2>
                    <div class="blog-meta">
                        <span class="date"><i class="far fa-calendar-alt"></i> ${post.date}</span>
                        <span class="read-time"><i class="far fa-clock"></i> ${post.readTime}</span>
                    </div>
                    <p class="blog-preview">
                        ${post.preview}
                    </p>
                    <button class="read-more-btn" data-post-id="${i}">Read More →</button>
                    
                    <!-- Social Share Buttons -->
                    <div class="social-share">
                        <span>Share:</span>
                        <a href="#" class="share-btn" aria-label="Share on Facebook"><i class="fab fa-facebook"></i></a>
                        <a href="#" class="share-btn" aria-label="Share on Twitter"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="share-btn" aria-label="Share on LinkedIn"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
            `;
            
            // Add click event to the card
            article.addEventListener('click', function() {
                const postId = parseInt(this.getAttribute('data-post-id'));
                showSinglePost(postId);
            });
            
            // Add click event to read more button
            const readMoreBtn = article.querySelector('.read-more-btn');
            readMoreBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const postId = parseInt(this.getAttribute('data-post-id'));
                showSinglePost(postId);
            });
            
            // Add click events to share buttons
            const shareButtons = article.querySelectorAll('.share-btn');
            shareButtons.forEach(btn => {
                btn.addEventListener('click', handleShareClick);
            });
            
            // Append to blog grid
            blogGrid.appendChild(article);
        }
    }
    
    // Call the function to render posts
    renderAdditionalPosts();

    // ===================================
    // NAVIGATION FUNCTIONALITY
    // ===================================
    
    /*
       Section Navigation:
       Implements SPA-like behavior without page reloads.
       
       How it works:
       1. User clicks navigation link
       2. JavaScript prevents default link behavior
       3. Hide all sections (remove .active class)
       4. Show target section (add .active class)
       5. Update active nav link styling
       6. Close mobile menu if open
       7. Smooth scroll to top
       
       Benefits:
       - Faster than full page reload
       - Preserves scroll position and state
       - Smooth transitions
       - Better user experience
       
       data-section attribute:
       - Links HTML (navigation) to JavaScript (logic)
       - Stores which section to show
       - Cleaner than parsing href values
    */
    
    /**
     * Handle navigation between different sections
     * Shows the selected section and hides others
     */
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section from data attribute
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section, hide others
            sections.forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(targetSection).classList.add('active');
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            
            // Scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    /*
       Mobile Menu Toggle:
       Hamburger menu for small screens.
       
       Functionality:
       - Toggles .active class on nav menu
       - Animates hamburger icon (3 bars)
         - Top bar: Rotates 45deg, moves down
         - Middle bar: Fades out (opacity 0)
         - Bottom bar: Rotates -45deg, moves up
       - Result: Forms an "X" when open
       
       CSS handles:
       - Menu slide down animation
       - Bar rotation transforms
       - Smooth transitions
    */
    /**
     * Mobile menu toggle functionality
     * Opens/closes the navigation menu on mobile devices
     */
    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = this.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(45deg) translateY(8px)' 
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(-45deg) translateY(-8px)' 
            : 'none';
    });

    // ===================================
    // BLOG POST FUNCTIONALITY
    // ===================================
    
    /*
       Blog Post Display:
       Opens full post view when user clicks a card or "Read More".
       
       Flow:
       1. Get post ID from data attribute
       2. Call showSinglePost() function
       3. Fetch post content from blogPosts object
       4. Build HTML with template literal
       5. Insert into #singlePostContent
       6. Hide blog grid, show single post section
       7. Load existing comments
       8. Scroll to top
       
       Event Delegation:
       - Attaches listeners to static AND dynamic posts
       - Works for posts created after page load
       - More efficient than individual listeners
    */
    
    /**
     * Display full blog post when "Read More" is clicked
     * Implements SPA-like behavior without page reload
     */
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click event
            const postId = parseInt(this.getAttribute('data-post-id'));
            showSinglePost(postId);
        });
    });

    /**
     * Alternative: Click anywhere on blog card to open post
     */
    document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const postId = parseInt(this.getAttribute('data-post-id'));
            showSinglePost(postId);
        });
    });

    /*
       Show Single Post Function:
       Core function that displays full blog post.
       
       Parameters:
       @param {number} postId - ID of post to display (1-40)
       
       Process:
       1. Store current post ID in variable
       2. Retrieve post object from blogPosts
       3. Build HTML string with post data
       4. Insert HTML into DOM
       5. Switch sections (hide grid, show single)
       6. Load comments for this post
       7. Smooth scroll to top
       
       Template Literal:
       - Clean way to build complex HTML
       - Injects data with ${variable}
       - Preserves formatting and indentation
    */
    /**
     * Show individual blog post with full content
     * @param {number} postId - ID of the post to display
     */
    function showSinglePost(postId) {
        currentPostId = postId;
        const post = blogPosts[postId];
        
        // Build the single post HTML
        const postHTML = `
            <h2>${post.title}</h2>
            <div class="post-meta">
                <span class="date"><i class="far fa-calendar-alt"></i> ${post.date}</span>
                <span class="read-time"><i class="far fa-clock"></i> ${post.readTime}</span>
                <span class="category"><i class="fas fa-tag"></i> ${post.category}</span>
            </div>
            <img src="${post.image}" alt="${post.title}" class="post-image">
            <div class="post-body">
                ${post.body}
            </div>
        `;
        
        // Insert content into single post section
        singlePostContent.innerHTML = postHTML;
        
        // Hide home section, show single post
        homeSection.classList.remove('active');
        singlePostSection.classList.add('active');
        
        // Load existing comments for this post
        displayComments(postId);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /*
       Back Button:
       Returns user to blog post listing.
       
       Actions:
       - Hide single post section
       - Show home/blog grid section
       - Clear current post ID
       - Scroll to top
       
       Simple but essential for navigation flow.
    */
    /**
     * Back button: Return to blog list
     */
    backBtn.addEventListener('click', function() {
        singlePostSection.classList.remove('active');
        homeSection.classList.add('active');
        currentPostId = null;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===================================
    // COMMENT FUNCTIONALITY
    // ===================================
    
    /*
       Comment System:
       Allows users to leave comments on blog posts.
       
       Features:
       - Form validation (no empty submissions)
       - Real-time display (no page reload)
       - Timestamp generation
       - XSS protection (escapeHTML function)
       - Per-post comment storage
       - Success notification
       
       Data Flow:
       1. User fills form and submits
       2. JavaScript validates input
       3. Creates comment object
       4. Adds to postComments[postId] array
       5. Calls displayComments() to show
       6. Clears form fields
       7. Shows success notification
       
       Security:
       - escapeHTML() prevents XSS attacks
       - Required fields prevent empty comments
       - Trim() removes whitespace-only submissions
    */
    
    /**
     * Handle comment form submission
     * Validates input and adds comment to the list
     */
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form from submitting normally
        
        // Get form values
        const nameInput = document.getElementById('commentName');
        const commentInput = document.getElementById('commentText');
        const name = nameInput.value.trim();
        const commentText = commentInput.value.trim();
        
        // Validate inputs - prevent empty submissions
        if (name === '' || commentText === '') {
            alert('Please fill in both name and comment fields.');
            return;
        }
        
        // Create comment object
        const comment = {
            name: name,
            text: commentText,
            date: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
            time: new Date().toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            })
        };
        
        // Add comment to storage
        postComments[currentPostId].push(comment);
        
        // Display updated comments
        displayComments(currentPostId);
        
        // Clear form fields
        nameInput.value = '';
        commentInput.value = '';
        
        // Show success feedback
        showNotification('Comment added successfully!');
    });

    /*
       Display Comments Function:
       Renders all comments for a specific post.
       
       Parameters:
       @param {number} postId - ID of post to show comments for
       
       Process:
       1. Get comments array for this post
       2. Check if empty (show "no comments" message)
       3. Loop through comments
       4. Build HTML for each comment
       5. Insert all HTML at once (better performance)
       
       Escape HTML:
       - Prevents XSS (Cross-Site Scripting) attacks
       - Converts < > to &lt; &gt;
       - Makes user input safe to display
    */
    /**
     * Display all comments for a specific post
     * @param {number} postId - ID of the post
     */
    function displayComments(postId) {
        const comments = postComments[postId];
        
        // Check if there are any comments
        if (!comments || comments.length === 0) {
            commentsList.innerHTML = '<p class="no-comments">No comments yet. Be the first to share your thoughts!</p>';
            return;
        }
        
        // Build HTML for all comments
        let commentsHTML = '';
        comments.forEach(comment => {
            commentsHTML += `
                <div class="comment-item">
                    <div class="comment-author">${escapeHTML(comment.name)}</div>
                    <div class="comment-date">${comment.date} at ${comment.time}</div>
                    <div class="comment-text">${escapeHTML(comment.text)}</div>
                </div>
            `;
        });
        
        commentsList.innerHTML = commentsHTML;
    }

    /*
       Escape HTML Function:
       Security measure to prevent XSS attacks.
       
       How it works:
       1. Create temporary div element
       2. Set textContent (browser auto-escapes)
       3. Return innerHTML (escaped HTML)
       
       Example:
       Input:  <script>alert('xss')</script>
       Output: &lt;script&gt;alert('xss')&lt;/script&gt;
       
       Why necessary:
       - User input can contain malicious code
       - Prevents script injection
       - Essential security practice
    */
    /**
     * Escape HTML to prevent XSS attacks
     * @param {string} text - Text to escape
     * @returns {string} - Escaped text
     */
    function escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ===================================
    // SEARCH FUNCTIONALITY
    // ===================================
    
    /*
       Real-Time Search:
       Filters blog posts as user types.
       
       How it works:
       1. Get search input value
       2. Convert to lowercase for case-insensitive search
       3. Loop through all blog cards
       4. Extract title and preview text
       5. Check if search term is in either
       6. Show matching posts, hide others
       
       Triggers:
       - Button click
       - Input event (as user types)
       - Enter key press
       
       Performance:
       - Simple string matching (fast)
       - No complex algorithms needed
       - Works on both static and dynamic posts
       
       User Experience:
       - Instant feedback
       - No page reload
       - Clear empty state (if no search, show all)
    */
    
    /**
     * Filter blog posts based on search query
     * Searches in title and preview text
     */
    function searchPosts() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const blogCards = document.querySelectorAll('.blog-card');
        
        // If search is empty, show all posts
        if (searchTerm === '') {
            blogCards.forEach(card => {
                card.style.display = 'flex';
            });
            return;
        }
        
        // Filter posts based on search term
        blogCards.forEach(card => {
            const title = card.querySelector('.blog-title').textContent.toLowerCase();
            const preview = card.querySelector('.blog-preview').textContent.toLowerCase();
            
            // Show card if title or preview contains search term
            if (title.includes(searchTerm) || preview.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Trigger search on button click
    searchBtn.addEventListener('click', searchPosts);
    
    // Trigger search as user types (real-time search)
    searchInput.addEventListener('input', searchPosts);
    
    // Trigger search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchPosts();
        }
    });

    // ===================================
    // CATEGORY FILTER FUNCTIONALITY
    // ===================================
    
    /*
       Category Filtering:
       Shows only posts from selected category.
       
       Process:
       1. User clicks category card
       2. Get category from data-filter attribute
       3. Loop through all blog posts
       4. Show posts matching category, hide others
       5. Switch to home section to show results
       6. Update navigation state
       7. Show notification
       
       Attributes:
       - data-filter on category cards: "technology", "design", etc.
       - data-category on blog posts: matches filter value
       
       Reset:
       - User can click "Home" to show all posts again
       - Or use search to filter differently
    */
    
    /**
     * Filter blog posts by category when category item is clicked
     */
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const filterCategory = this.getAttribute('data-filter');
            const blogCards = document.querySelectorAll('.blog-card');
            
            // Show only posts matching the selected category
            blogCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (cardCategory === filterCategory) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Switch to home section to show filtered results
            sections.forEach(section => section.classList.remove('active'));
            homeSection.classList.add('active');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('[data-section="home"]').classList.add('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Show notification
            showNotification(`Showing ${filterCategory} posts`);
        });
    });

    // ===================================
    // CONTACT FORM FUNCTIONALITY
    // ===================================
    
    /*
       Contact Form Handler:
       Validates and processes contact form submissions.
       
       Validation:
       - All fields required
       - Email format validation (regex)
       - Trim whitespace
       
       Flow:
       1. Prevent default form submission
       2. Get and validate field values
       3. Check email format with regex
       4. Log data (would send to server in production)
       5. Show success notification
       6. Reset form
       
       Email Regex:
       - Matches: user@domain.com
       - Rejects: invalid formats
       - Basic validation (not perfect, but good enough)
       
       Production:
       - Would send to backend API
       - Would store in database
       - Would send email notification
       - Would have CAPTCHA to prevent spam
    */
    
    /**
     * Handle contact form submission
     */
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Validate inputs
        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields.');
            return;
        }
        
        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', { name, email, message });
        
        // Show success message
        showNotification('Thank you for your message! We\'ll get back to you soon.');
        
        // Clear form
        contactForm.reset();
    });

    // ===================================
    // SOCIAL SHARE FUNCTIONALITY
    // ===================================
    
    /*
       Social Sharing:
       Handles share button clicks.
       
       Current Implementation:
       - Demo mode (just shows notification)
       - Logs URL and title to console
       
       Production Implementation Would:
       - Open native share dialog (navigator.share API)
       - Or open popup windows for each platform
       - Copy link to clipboard
       - Track share events for analytics
       
       Platform-Specific Sharing:
       - Facebook: facebook.com/sharer/sharer.php?u=URL
       - Twitter: twitter.com/intent/tweet?url=URL&text=TITLE
       - LinkedIn: linkedin.com/sharing/share-offsite/?url=URL
       
       Stop Propagation:
       - Prevents card click when clicking share button
       - Essential for nested click events
    */
    
    /**
     * Handle social share button clicks
     * In a real app, these would open actual share dialogs
     */
    function handleShareClick(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Get current page URL
        const url = window.location.href;
        const title = document.title;
        
        // Show notification (in a real app, this would open share dialog)
        showNotification('Share link copied! (Demo mode)');
        
        console.log('Share:', { url, title });
    }
    
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', handleShareClick);
    });

    // ===================================
    // NOTIFICATION SYSTEM
    // ===================================
    
    /*
       Toast Notifications:
       Temporary success messages for user actions.
       
       Features:
       - Slide in from right
       - Auto-dismiss after 3 seconds
       - Slide out animation
       - Green gradient background
       - Fixed position (top-right)
       - High z-index (appears above all content)
       
       Process:
       1. Create div element
       2. Set styles inline (easier than CSS classes)
       3. Add to page
       4. Wait 3 seconds
       5. Slide out animation
       6. Remove from DOM after animation
       
       Use Cases:
       - Comment submitted
       - Form sent
       - Filter applied
       - Share clicked
       - Any success action
       
       Animations:
       - Defined in CSS (slideInRight, slideOutRight)
       - Or injected inline styles
       - Smooth 0.3s transitions
    */
    
    /**
     * Show temporary notification message
     * @param {string} message - Message to display
     */
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            font-weight: 600;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ===================================
    
    /*
       Smooth Scrolling:
       Enhances anchor link navigation.
       
       Behavior:
       - Intercepts anchor link clicks
       - Prevents default jump
       - Smoothly scrolls to target
       - Better user experience
       
       Selector:
       - a[href^="#"]: All links starting with #
       - Includes internal navigation
       - Excludes external links
       
       Exception:
       - Skips navigation links (handled separately)
       - Checks for .nav-link class
       - Prevents conflict with section switching
       
       scrollIntoView Options:
       - behavior: 'smooth' (animated scroll)
       - block: 'start' (align to top)
       - Native browser API (well-supported)
    */
    
    /**
     * Add smooth scrolling to all anchor links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links (not navigation)
            if (href !== '#' && !this.classList.contains('nav-link')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===================================
    // ANIMATIONS ON SCROLL
    // ===================================
    
    /*
       Dynamic Animation Injection:
       Adds CSS keyframes for notifications.
       
       Why inject CSS?
       - Keeps animation code with related JS
       - Alternative to separate CSS file
       - Can be conditionally loaded
       
       Keyframes:
       - slideInRight: Enters from right side
       - slideOutRight: Exits to right side
       - Transform + opacity for smooth effect
       
       Method:
       - Create <style> element
       - Set textContent to CSS
       - Append to <head>
       - Browser parses and applies
       
       Used By:
       - showNotification() function
       - Provides entrance/exit animations
    */
    
    /**
     * Add animation styles for notifications
     */
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ===================================
    // INITIALIZE
    // ===================================
    
    /*
       Initialization Complete:
       All event listeners attached and ready.
       
       Console Log:
       - Confirms successful load
       - Lists loaded features
       - Helpful for debugging
       - Can be removed in production
       
       At This Point:
       - All 40 blog posts rendered
       - All click handlers attached
       - Search ready
       - Comments system ready
       - Mobile menu functional
       - Forms validated
       - Animations loaded
       
       The website is now fully interactive!
    */
    
    console.log('Blog website initialized successfully!');
    console.log('Features loaded: Navigation, Search, Comments, Categories, Contact Form');
});

/*
   END OF FILE
   
   Summary:
   - 40 blog posts across 4 categories
   - Full SPA-like navigation
   - Real-time search and filtering
   - Comment system
   - Form validation
   - Responsive mobile menu
   - Social sharing
   - Smooth animations
   
   Total Lines: ~1100+
   Total Posts: 40
   Categories: 4 (Technology, Design, Lifestyle, Business)
   
   Built with vanilla JavaScript - no frameworks required!
*/
