// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.backgroundColor = 'var(--primary-color)';
        navbar.style.padding = '1rem 0';
    }
});

// Form submission handler with Formspree integration
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const submitText = submitBtn.querySelector('.submit-text');
    const loadingText = submitBtn.querySelector('.loading-text');
    const formMessage = document.getElementById('formMessage');
    
    // Show loading state
    submitText.classList.add('d-none');
    loadingText.classList.remove('d-none');
    submitBtn.disabled = true;
    
    try {
        const formData = new FormData(this);
        const response = await fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            formMessage.innerHTML = '<div class="alert alert-success">Thank you for your message! I will get back to you soon.</div>';
            this.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        formMessage.innerHTML = '<div class="alert alert-danger">Sorry, there was an error sending your message. Please try again later or contact me directly at solomonhassan096@gmail.com.</div>';
    } finally {
        // Reset button state
        submitText.classList.remove('d-none');
        loadingText.classList.add('d-none');
        submitBtn.disabled = false;
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Add active class to navigation links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// RAG AI Assistant functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const closeChatbot = document.getElementById('closeChatbot');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    
    // Portfolio Knowledge Base - This simulates the RAG system's knowledge source
    const portfolioKnowledge = {
        personal: {
            name: "Solomon Hassan",
            title: "Mechatronics Engineer",
            description: "Hardworking and detail-oriented engineer with hands-on experience in maintenance, problem-solving, and technical drafting",
            education: [
                "Master of Science (MSc), Mechatronics Engineering (2023 – 2024) at Ashesi University",
                "Master of Advanced Studies (MAS), Mechatronics Engineering (2022) at ETH Zürich",
                "Bachelor of Science (BSc), Mechanical Engineering (2017 – 2021) at University of Mines and Technology"
            ],
            experience: "5+ years in engineering with roles in maintenance, technical drafting, and research",
            philosophy: "Passionate about product development and project engineering, with a long-term goal of becoming a lecturer dedicated to bridging the gap between classroom theory and practical engineering applications"
        },
        skills: [
            "SolidWorks", "AutoCAD", "MATLAB", "Python", "3D Printing", 
            "CNC Machining", "FEA Analysis", "Graph Neural Networks", "Sketchup"
        ],
        projects: [
            {
                name: "Graph Neural Networks for Mechanics",
                description: "Comparative study of GNNs for solving mechanics problems, motivated by improving efficiency and scalability beyond traditional FEA methods",
                tags: ["Research", "GNN", "FEA"],
                outcome: "Thesis project at Ashesi University and ETH Zürich"
            },
            {
                name: "Trench Crossing Robot",
                description: "Developed a trench crossing robot as part of a team, serving as CAD designer and 3D Printing & Assembly Specialist",
                tags: ["Robotics", "CAD Design", "3D Printing"],
                outcome: "Course project at Ashesi University and ETH Zürich"
            },
            {
                name: "Vertical IoT Hydroponics System",
                description: "Designed the structure of a vertical IoT hydroponics system for a design challenge project",
                tags: ["IoT", "Hydroponics", "Sustainable Design"],
                outcome: "Design Challenge Project at Ashesi University"
            },
            {
                name: "Urban Farming Prototype",
                description: "Worked as team's CAD designer and member of the Machining team",
                tags: ["CAD Design", "Machining", "Prototyping"],
                outcome: "Course project at Ashesi University and ETH Zürich"
            },
            {
                name: "Modification of Electric Can Crusher",
                description: "Modified the design of a two-can electric crusher using scotch-yoke mechanism to crush both steel and aluminium cans",
                tags: ["Mechanical Design", "CAD", "Prototyping"],
                outcome: "Thesis project at University of Mines and Technology"
            }
        ],
        experience: [
            {
                role: "Junior Maintenance Engineer",
                company: "HPW fresh and dry Ltd",
                duration: "Present",
                responsibilities: [
                    "Maintain and optimize metal detectors, dryers, and packing machines",
                    "Improve operations, reduce downtime, and manage spare parts effectively",
                    "Use data analytics to enhance machine performance and productivity"
                ]
            },
            {
                role: "Maintenance Technician Intern",
                company: "HPW fresh and dry Ltd",
                duration: "2024 (3 months)",
                responsibilities: [
                    "Conducted daily equipment inspections to ensure production readiness and prevent failures",
                    "Assisted in repairing faulty equipment and troubleshooting design issues",
                    "Provided technical support for fabrication, manufacturing, and simulations"
                ]
            },
            {
                role: "Draftsman Intern",
                company: "GRO Oilfield Alliance",
                duration: "2019 (2 months)",
                responsibilities: [
                    "Created and updated 2D/3D technical drawings for piping, mechanical, and structural systems",
                    "Ensured design accuracy, compliance with ISO 14001, and supported fabrication",
                    "Collaborated with engineers and conducted site visits for data collection and verification"
                ]
            }
        ],
        contact: {
            email: "solomonhassan096@gmail.com",
            phone: "(+233)-572220408",
            address: "WS-638-0381, Apremdo, Western Region, Ghana",
            linkedin: "linkedin.com/in/solomon-hassan-510453186",
            availability: "Available for engineering projects and research collaborations"
        }
    };
    
    // Toggle chatbot visibility
    chatbotToggle.addEventListener('click', function() {
        chatbotContainer.classList.toggle('active');
        if (chatbotContainer.classList.contains('active')) {
            chatbotInput.focus();
        }
    });
    
    closeChatbot.addEventListener('click', function() {
        chatbotContainer.classList.remove('active');
    });
    
    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message === '') return;
        
        // Add user message to chat
        addMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simulate typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message bot-message typing';
        typingIndicator.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        chatbotMessages.appendChild(typingIndicator);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        
        // Process message and generate response after a delay
        setTimeout(() => {
            chatbotMessages.removeChild(typingIndicator);
            const response = generateRAGResponse(message);
            addMessage(response.text, 'bot', response.suggestions);
        }, 1500);
    }
    
    // Add message to chat
    function addMessage(text, sender, suggestions = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatarIcon = sender === 'bot' ? 'fas fa-robot' : 'fas fa-user';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="${avatarIcon}"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
        
        chatbotMessages.appendChild(messageDiv);
        
        // Add suggestion chips if provided
        if (suggestions && suggestions.length > 0) {
            const suggestionsDiv = document.createElement('div');
            suggestionsDiv.className = 'suggestion-chips';
            
            suggestions.forEach(suggestion => {
                const chip = document.createElement('div');
                chip.className = 'suggestion-chip';
                chip.textContent = suggestion;
                chip.addEventListener('click', function() {
                    chatbotInput.value = suggestion;
                    sendMessage();
                });
                suggestionsDiv.appendChild(chip);
            });
            
            chatbotMessages.appendChild(suggestionsDiv);
        }
        
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Generate RAG-based response
    function generateRAGResponse(message) {
        const lowerMessage = message.toLowerCase();
        let response = { text: "", suggestions: [] };
        
        // Extract context from the knowledge base
        const context = extractRelevantContext(lowerMessage);
        
        // Generate response based on context and intent
        if (isGreeting(lowerMessage)) {
            response.text = generateGreetingResponse();
            response.suggestions = ["Tell me about your skills", "What projects have you worked on?", "How can I contact you?"];
        } else if (isAboutQuery(lowerMessage)) {
            response.text = generateAboutResponse(context);
            response.suggestions = ["What's your educational background?", "Tell me about your experience", "What are your career goals?"];
        } else if (isSkillsQuery(lowerMessage)) {
            response.text = generateSkillsResponse(context);
            response.suggestions = ["Which skills are your strongest?", "How do you apply these skills?", "Tell me about your CAD experience"];
        } else if (isProjectsQuery(lowerMessage)) {
            response.text = generateProjectsResponse(context);
            response.suggestions = ["Tell me about the GNN research", "What was the trench crossing robot?", "Tell me about your hydroponics system"];
        } else if (isExperienceQuery(lowerMessage)) {
            response.text = generateExperienceResponse(context);
            response.suggestions = ["What do you do as a Junior Maintenance Engineer?", "Tell me about your internship experiences", "What industries have you worked in?"];
        } else if (isContactQuery(lowerMessage)) {
            response.text = generateContactResponse(context);
            response.suggestions = ["What's your email?", "Are you available for collaborations?", "How can I see more of your work?"];
        } else if (isAdviceQuery(lowerMessage)) {
            response.text = generateAdviceResponse(context, lowerMessage);
            response.suggestions = ["What's your approach to engineering problems?", "How do you balance theory and practice?", "What makes a successful engineering project?"];
        } else {
            response.text = generateDefaultResponse(context);
            response.suggestions = ["Tell me about yourself", "What are your skills?", "Show me your projects", "How can I contact you?"];
        }
        
        return response;
    }
    
    // Extract relevant context from knowledge base
    function extractRelevantContext(query) {
        const context = {
            personal: {},
            skills: [],
            projects: [],
            experience: [],
            contact: {}
        };
        
        // Extract personal information
        if (query.includes('education') || query.includes('degree') || query.includes('university')) {
            context.personal.education = portfolioKnowledge.personal.education;
        }
        
        if (query.includes('experience') || query.includes('years') || query.includes('worked')) {
            context.personal.experience = portfolioKnowledge.personal.experience;
        }
        
        if (query.includes('philosophy') || query.includes('goal') || query.includes('career')) {
            context.personal.philosophy = portfolioKnowledge.personal.philosophy;
        }
        
        // Extract skills
        if (query.includes('skill') || query.includes('expert') || query.includes('proficient')) {
            context.skills = portfolioKnowledge.skills;
        } else {
            // Find specific skills mentioned
            portfolioKnowledge.skills.forEach(skill => {
                if (query.includes(skill.toLowerCase().split(' ')[0])) {
                    context.skills.push(skill);
                }
            });
        }
        
        // Extract projects
        if (query.includes('project') || query.includes('work') || query.includes('portfolio') || query.includes('research')) {
            context.projects = portfolioKnowledge.projects;
        } else {
            // Find specific projects mentioned
            portfolioKnowledge.projects.forEach(project => {
                if (query.includes(project.name.toLowerCase().split(' ')[0]) || 
                    project.tags.some(tag => query.includes(tag.toLowerCase()))) {
                    context.projects.push(project);
                }
            });
        }
        
        // Extract experience
        if (query.includes('experience') || query.includes('job') || query.includes('work') || query.includes('role')) {
            context.experience = portfolioKnowledge.experience;
        }
        
        // Extract contact information
        if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('hire') || query.includes('collaborat')) {
            context.contact = portfolioKnowledge.contact;
        }
        
        return context;
    }
    
    // Intent detection functions
    function isGreeting(message) {
        return /hello|hi|hey|greetings|good morning|good afternoon/.test(message);
    }
    
    function isAboutQuery(message) {
        return /about|who are you|background|introduce/.test(message);
    }
    
    function isSkillsQuery(message) {
        return /skill|expert|proficient|what can you do|ability/.test(message);
    }
    
    function isProjectsQuery(message) {
        return /project|work|portfolio|case study|research|what have you done/.test(message);
    }
    
    function isExperienceQuery(message) {
        return /experience|job|work|role|position/.test(message);
    }
    
    function isContactQuery(message) {
        return /contact|email|phone|reach|hire|available|collaborat/.test(message);
    }
    
    function isAdviceQuery(message) {
        return /advice|recommend|suggest|how should|what would you do/.test(message);
    }
    
    // Response generation functions
    function generateGreetingResponse() {
        return `Hello! I'm an AI assistant for Solomon Hassan's portfolio. I have access to all the information about his skills, projects, and experience. I can answer your questions and even provide advice based on his engineering philosophy and expertise. How can I help you today?`;
    }
    
    function generateAboutResponse(context) {
        let response = `Based on Solomon's portfolio, `;
        
        if (context.personal.education) {
            response += `he has an impressive educational background including ${context.personal.education.join(', ')}. `;
        }
        
        if (context.personal.experience) {
            response += `${context.personal.experience}. `;
        }
        
        if (context.personal.philosophy) {
            response += `His career philosophy is that ${context.personal.philosophy}. `;
        }
        
        if (Object.keys(context.personal).length === 0) {
            response = `Solomon Hassan is a ${portfolioKnowledge.personal.title}. ${portfolioKnowledge.personal.description}. He has ${portfolioKnowledge.personal.experience} and his career goal is ${portfolioKnowledge.personal.philosophy}.`;
        }
        
        return response;
    }
    
    function generateSkillsResponse(context) {
        if (context.skills.length > 0) {
            return `Solomon's key skills include: ${context.skills.join(', ')}. He has applied these skills across various projects including robotics, IoT systems, and mechanical design.`;
        } else {
            return `Solomon has expertise in ${portfolioKnowledge.skills.join(', ')}. He's particularly strong in CAD design (SolidWorks, AutoCAD) and programming (MATLAB, Python), as demonstrated in his academic projects and professional work.`;
        }
    }
    
    function generateProjectsResponse(context) {
        if (context.projects.length > 0) {
            let response = "Here are some of Solomon's notable projects: ";
            context.projects.forEach(project => {
                response += `${project.name} - ${project.description}. `;
            });
            return response;
        } else {
            return `Solomon has worked on several innovative projects including research on Graph Neural Networks for mechanics, development of a trench crossing robot, design of a vertical IoT hydroponics system, and modification of an electric can crusher. Each project demonstrates his ability to combine theoretical knowledge with practical engineering applications.`;
        }
    }
    
    function generateExperienceResponse(context) {
        if (context.experience.length > 0) {
            let response = "Solomon's professional experience includes: ";
            context.experience.forEach(exp => {
                response += `${exp.role} at ${exp.company} (${exp.duration}). `;
            });
            return response;
        } else {
            return `Solomon is currently working as a Junior Maintenance Engineer at HPW fresh and dry Ltd, where he maintains and optimizes industrial equipment. Previously, he completed internships as a Maintenance Technician at the same company and as a Draftsman at GRO Oilfield Alliance, gaining experience in technical drafting, equipment maintenance, and troubleshooting.`;
        }
    }
    
    function generateContactResponse(context) {
        if (Object.keys(context.contact).length > 0) {
            return `You can contact Solomon via email at ${portfolioKnowledge.contact.email} or phone at ${portfolioKnowledge.contact.phone}. He's ${portfolioKnowledge.contact.availability}. You can also connect with him on LinkedIn (${portfolioKnowledge.contact.linkedin}) or visit his address at ${portfolioKnowledge.contact.address}.`;
        } else {
            return `Solomon is available for engineering projects and research collaborations. You can reach him at ${portfolioKnowledge.contact.email} or ${portfolioKnowledge.contact.phone}. He typically responds within 24 hours.`;
        }
    }
    
    function generateAdviceResponse(context, query) {
        let response = "Based on Solomon's experience and engineering philosophy, ";
        
        if (query.includes('design') || query.includes('cad') || query.includes('drafting')) {
            response += "he would recommend focusing on both aesthetic and functional aspects of design while ensuring manufacturability. His experience at GRO Oilfield Alliance taught him the importance of precision in technical drawings and compliance with standards like ISO 14001. ";
        }
        
        if (query.includes('maintenance') || query.includes('equipment') || query.includes('optimization')) {
            response += "preventive maintenance and data-driven optimization are key. At HPW, he uses analytics to enhance machine performance and reduce downtime through strategic spare parts management. ";
        }
        
        if (query.includes('research') || query.includes('academic') || query.includes('theory')) {
            response += "bridging theory and practice is essential. His research on Graph Neural Networks for mechanics demonstrates how advanced computational methods can enhance traditional engineering approaches like FEA. ";
        }
        
        if (query.includes('project') || query.includes('team') || query.includes('collaboration')) {
            response += "effective teamwork and clear communication are crucial. In projects like the trench crossing robot and urban farming prototype, he successfully collaborated with team members while taking responsibility for specific technical aspects. ";
        }
        
        response += "Would you like more specific advice on any particular aspect of engineering or project development?";
        
        return response;
    }
    
    function generateDefaultResponse(context) {
        return "I'm not sure I understand your question completely. I have access to Solomon's portfolio information including his skills, projects, experience, and contact details. Could you rephrase your question or ask about something specific from his portfolio?";
    }
    
    // Event listeners for sending messages
    sendMessageBtn.addEventListener('click', sendMessage);
    
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Add typing indicator styles
    const style = document.createElement('style');
    style.textContent = `
        .typing .message-content {
            background: #e9f7fe !important;
        }
        
        .typing-dots {
            display: flex;
            gap: 4px;
        }
        
        .typing-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #3498db;
            animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dots span:nth-child(1) {
            animation-delay: 0s;
        }
        
        .typing-dots span:nth-child(2) {
            animation-delay: 0.2s;
        }
        
        .typing-dots span:nth-child(3) {
            animation-delay: 0.4s;
        }
        
        @keyframes typing {
            0%, 60%, 100% {
                transform: translateY(0);
                opacity: 0.4;
            }
            30% {
                transform: translateY(-5px);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});