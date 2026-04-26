export const categories = [
  "Development",
  "DevOps",
  "Management",
  "Portfolio",
  "Learning",
];

export const useCases = [
  {
    id: 1,
    title: "Version Control",
    category: "Development",
    icon: "GitBranch",
    shortDescription: "Track changes in your code across multiple versions.",
    fullDescription: "GitHub provides a robust system to track code changes, revert to previous states, and maintain a complete history of a project. This allows developers to experiment safely without fear of permanently breaking working code.",
    example: "Using 'git commit' to save a checkpoint of a feature, and 'git log' to trace bugs back to the exact change that caused them.",
    whyItMatters: "Eliminates the 'it works on my machine' problem and ensures no code is ever lost."
  },
  {
    id: 2,
    title: "Collaborative Development",
    category: "Development",
    icon: "Users",
    shortDescription: "Work on the same codebase simultaneously with a team.",
    fullDescription: "Multiple developers can clone the exact same repository, work on isolated branches, and merge their progress into a central trunk. GitHub seamlessly handles resolving these parallel workstreams.",
    example: "Two engineers working on the frontend and backend of a login screen simultaneously, then merging their work together via Pull Requests.",
    whyItMatters: "Dramatically speeds up product development and reduces team friction."
  },
  {
    id: 3,
    title: "Code Reviews",
    category: "Development",
    icon: "Eye",
    shortDescription: "Ensure code quality by reviewing peers' code iteratively.",
    fullDescription: "Through Pull Requests, developers can comment on specific lines of code, suggest changes, or approve logic before it reaches the main branch. This creates an environment of shared learning and higher quality standards.",
    example: "A senior engineer leaving notes on a junior developer's PR to optimize a slow database query.",
    whyItMatters: "Catches bugs before production and maintains coding standards across teams."
  },
  {
    id: 4,
    title: "Open Source Contribution",
    category: "Learning",
    icon: "Globe",
    shortDescription: "Contribute to and collaborate on public software projects.",
    fullDescription: "GitHub hosts millions of open source repositories. Anyone can view the code, report bugs, or submit their own patches to improve software used by millions worldwide.",
    example: "Identifying a bug in the React framework, writing a fix locally, and submitting a Pull Request to the official Meta repository.",
    whyItMatters: "Drives the collective advancement of global software and builds individual credibility."
  },
  {
    id: 5,
    title: "Templates & Boilerplates",
    category: "Development",
    icon: "Copy",
    shortDescription: "Kickstart projects rapidly using pre-configured codebases.",
    fullDescription: "Developers can define repositories as 'templates'. When starting a new project, instead of configuring everything from scratch, you can instantiate a new repo from a template with a single click.",
    example: "Using a Next.js + Tailwind + TypeScript template repository to launch a new SaaS project in minutes instead of hours.",
    whyItMatters: "Saves countless hours of tedious setup and enforces architectural consistency."
  },
  {
    id: 6,
    title: "Bug Tracking",
    category: "Management",
    icon: "Bug",
    shortDescription: "Log, discuss, and resolve software defects actively.",
    fullDescription: "GitHub Issues allow users to create tickets for bugs. Teams can assign them to specific developers, tag them with labels (e.g., 'high priority'), and link them to the pull requests that fix them.",
    example: "A user reporting a crash on iOS via a GitHub Issue, which a developer then assigns to themselves and closes alongside a merge.",
    whyItMatters: "Ensures defects are systematically handled rather than forgotten in chat messages."
  },
  {
    id: 7,
    title: "CI/CD Pipelines",
    category: "DevOps",
    icon: "PlayCircle",
    shortDescription: "Automate code building, testing, and deployment processes.",
    fullDescription: "With GitHub Actions, repositories can define automated workflows triggered by events like a push or a PR. These workflows compile code, run security checks, and push artifacts to production.",
    example: "A workflow that automatically deploys the `main` branch to AWS Elastic Beanstalk every time a PR is merged.",
    whyItMatters: "Removes manual human error from deployments and drastically shortens release cycles."
  },
  {
    id: 8,
    title: "Automated Testing",
    category: "DevOps",
    icon: "CheckSquare",
    shortDescription: "Run tests on every commit to ensure code stability.",
    fullDescription: "Integrating testing suites directly into GitHub ensures that no code is merged if it breaks existing functionality. Tests run in isolated containers ensuring a pristine environment.",
    example: "Running a suite of Jest unit tests inside a GitHub Action; the PR cannot be merged if any test fails.",
    whyItMatters: "Provide ultimate confidence to developers when making large refactoring changes."
  },
  {
    id: 9,
    title: "Code Deployment",
    category: "DevOps",
    icon: "Rocket",
    shortDescription: "Ship software directly from repositories to live servers.",
    fullDescription: "Connecting GitHub directly to platforms like Vercel, Netlify, or Heroku allows seamless, one-click or zero-click deployments to web servers whenever code changes.",
    example: "Updating a typo on the marketing website, committing to 'main', and having the site update 10 seconds later.",
    whyItMatters: "Makes releasing software as simple as saving a document."
  },
  {
    id: 10,
    title: "Dependency Updates",
    category: "DevOps",
    icon: "RefreshCw",
    shortDescription: "Automatically keep external packages and libraries updated.",
    fullDescription: "Tools like Dependabot scan your repository's package list (like package.json) and automatically generate Pull Requests when newer, more secure versions of your dependencies are released.",
    example: "Dependabot raising a PR to update `lodash` from v4.17.15 to v4.17.21 to patch a known security vulnerability.",
    whyItMatters: "Reduces security risks and technical debt with zero manual intervention."
  },
  {
    id: 11,
    title: "Task Tracking",
    category: "Management",
    icon: "Kanban",
    shortDescription: "Organize project tasks visually using built-in boards.",
    fullDescription: "GitHub Projects provides Kanban-style boards directly beside the code. Issues and Pull Requests can be dragged across columns like 'To Do', 'In Progress', and 'Done'.",
    example: "Planning a two-week agile sprint by moving issues into a 'Sprint 1' board and tracking their completion status.",
    whyItMatters: "Keeps project management highly integrated with the actual technical execution."
  },
  {
    id: 12,
    title: "Documentation",
    category: "Learning",
    icon: "BookOpen",
    shortDescription: "Maintain clear project wikis and documentation files.",
    fullDescription: "In addition to standard READMEs, repositories have dedicated Wikis and the capability to host deeply structured Markdown documentation that stays version-controlled right alongside the code.",
    example: "An enterprise API repository utilizing a 'docs' folder to generate an interactive static site explaining endpoints.",
    whyItMatters: "Good documentation is vital for developer onboarding and API adoption."
  },
  {
    id: 13,
    title: "Release Management",
    category: "DevOps",
    icon: "Tag",
    shortDescription: "Package and distribute specific versions of software.",
    fullDescription: "GitHub Releases allow developers to bundle a specific state of the code into a downloadable package. It supports semantic versioning tags, release notes, and attached compiled binaries.",
    example: "Tagging the repository as 'v2.0.0', publishing the release notes, and attaching the compiled Windows .exe installer.",
    whyItMatters: "Gives users clear, stable versions to download rather than bleeding-edge code."
  },
  {
    id: 14,
    title: "Team Collaboration",
    category: "Management",
    icon: "MessageSquare",
    shortDescription: "Discuss architecture and planning via Discussions.",
    fullDescription: "GitHub Discussions acts as a forum layer for repositories where users and developers can ask questions, propose new ideas, or share announcements without cluttering the Issue tracker.",
    example: "A community voting on the roadmap for the next major version of a popular open-source library.",
    whyItMatters: "Fosters a healthier community and separates feature chatter from explicit bug tickets."
  },
  {
    id: 15,
    title: "Showcase Projects",
    category: "Portfolio",
    icon: "Star",
    shortDescription: "Display your best work via profile highlights and pins.",
    fullDescription: "Users can pin their favored repositories directly to their GitHub profile. Combined with personalized profile READMEs, it serves as an interactive and technical resume.",
    example: "A developer pinning their Machine Learning chess bot and a popular npm package to the top of their profile.",
    whyItMatters: "Acts as undeniable proof of a developer's skills and consistent activity."
  },
  {
    id: 16,
    title: "GitHub Pages Hosting",
    category: "Portfolio",
    icon: "Layout",
    shortDescription: "Host static websites securely, directly from a repo.",
    fullDescription: "GitHub Pages serves HTML, CSS, and JS files straight from a repository. It's perfectly suited for blogs, portfolios, and product documentation sites, complete with custom domain support.",
    example: "Pushing a Gatsby.js portfolio to a 'gh-pages' branch and having it instantly live at username.github.io.",
    whyItMatters: "Provides free, highly-available web hosting with zero server configuration."
  },
  {
    id: 17,
    title: "Resume Enhancement",
    category: "Portfolio",
    icon: "FileText",
    shortDescription: "Demonstrate technical competence to recruiters.",
    fullDescription: "The contribution graph (green dots) and public repositories serve as an objective measure of an engineer's familiarities with various languages and standard version control workflows.",
    example: "A recruiter reviewing a candidate's GitHub profile to verify they have practical experience writing Go and React.",
    whyItMatters: "Often more impactful than a traditional paper resume in the tech industry."
  },
  {
    id: 18,
    title: "Code Backup",
    category: "Learning",
    icon: "HardDrive",
    shortDescription: "Safely store code in the cloud to prevent local data loss.",
    fullDescription: "By pushing local code to GitHub, developers create centralized, off-site backups of their entire codebase history. If a local computer is destroyed, zero work is lost.",
    example: "A laptop hard drive fails, but the developer simply clones the repository onto a new machine and resumes work instantly.",
    whyItMatters: "Provides critical insurance against hardware failure and accidents."
  },
  {
    id: 19,
    title: "Easy Sharing",
    category: "Portfolio",
    icon: "Share2",
    shortDescription: "Share specific code snippets quickly with developers.",
    fullDescription: "Using GitHub Gists, developers can share single files, brief scripts, or configuration snippets without needing to create an entire repository.",
    example: "Pasting a complex SQL query into a Gist and texting the link to a coworker for quick review.",
    whyItMatters: "Reduces the friction of sharing knowledge and small utilities."
  },
  {
    id: 20,
    title: "Dataset Tracking",
    category: "Learning",
    icon: "Database",
    shortDescription: "Manage changes to structured data files over time.",
    fullDescription: "While primarily for code, GitHub efficiently tracks line-by-line changes to structured text data like JSON or CSV files, allowing data scientists to version their datasets.",
    example: "A team of researchers continually updating a 'global-temperatures.csv' file and tracking the historical additions.",
    whyItMatters: "Brings the rigor of software version control to data curation."
  },
  {
    id: 21,
    title: "Learn from Open Source",
    category: "Learning",
    icon: "GraduationCap",
    shortDescription: "Study the architectures of world-class software.",
    fullDescription: "Since immense projects like Kubernetes, Linux, and React are open-source, junior developers have read-access to some of the highest-quality, production-tested codebases on the planet.",
    example: "A beginner reading the source code of the Redux library to understand advanced functional programming patterns in JavaScript.",
    whyItMatters: "Democratizes software engineering education."
  },
  {
    id: 22,
    title: "Forking Projects",
    category: "Development",
    icon: "SplitSquareHorizontal",
    shortDescription: "Create personal copies of repos to experiment freely.",
    fullDescription: "Forking clones an entire repository under a user's personal account. They can heavily modify this fork without affecting the original project, later submitting a PR if desired.",
    example: "A developer forking an abandoned open-source tool to modernize it and actively maintain their new version.",
    whyItMatters: "Ensures software can organically evolve even if the original authors stop maintaining it."
  },
  {
    id: 23,
    title: "Community Discussions",
    category: "Management",
    icon: "UsersRound",
    shortDescription: "Build community directly adjacent to the codebase.",
    fullDescription: "Through comprehensive READMEs, Codes of Conduct, and Contribution Guidelines, repositories can serve as the central hub for global software communities.",
    example: "The Python community organizing development sprints and welcoming newcomers via detailed repository guidelines.",
    whyItMatters: "Software is built by people; GitHub places social interaction next to the code."
  },
  {
    id: 24,
    title: "AI/ML Collaboration",
    category: "Development",
    icon: "Bot",
    shortDescription: "Utilize AI assistance for faster coding.",
    fullDescription: "With tools like GitHub Copilot integrated into the IDE and the platform, repositories leverage machine learning to suggest code completions and autogenerate boilerplate.",
    example: "Typing a comment '// function to parse JWT' and having Copilot immediately generate the complete syntax based on open-source standards.",
    whyItMatters: "Drastically boosts developer productivity and accelerates prototype creation."
  },
  {
    id: 25,
    title: "Infrastructure as Code",
    category: "DevOps",
    icon: "Server",
    shortDescription: "Version control your entire server infrastructure.",
    fullDescription: "Files defining cloud architecture (like Terraform or AWS CloudFormation scripts) are stored in GitHub. Changing a server configuration requires a PR, exactly like changing app code.",
    example: "Submitting a PR that changes an EC2 instance size from t2.micro to t3.medium in a Terraform file.",
    whyItMatters: "Ensures server infrastructure is reproducible, auditable, and easily reversible."
  }
];
