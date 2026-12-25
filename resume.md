# Ilja Safronovs

R&D engineer in 3D reconstruction (Gaussian splatting) at Giraffe360. Riga, Latvia.

[ilya.safronos@gmail.com](mailto:ilya.safronos@gmail.com) | [ilyaeis.github.io](https://ilyaeis.github.io/) | [LinkedIn](https://www.linkedin.com/in/ilja-safronovs) | [GitHub](https://github.com/ilyaeis)

I am a life-long student. I enjoy learning, solving problems and exploring. At Giraffe360 I work on Gaussian splatting: our pipeline takes 360° panoramas, fisheye images and LiDAR scans of a home and turns them into a 3D scene, and that scene into video. I develop algorithms in PyTorch and CUDA and read new papers. I also study financial engineering, to learn more mathematics and finance.

## Experience

### Giraffe360, Junior Software Engineer in the R&D team

Riga, July 2025 to present

- **Fixed blurry windows, outdoor views and mirrors in our 3D videos.** I found the cause and fixed it in our training code. It builds on the team's earlier window masks. It has been the default in all Giraffe360 Gaussian splat videos since June 2026. [Before and after](https://www.instagram.com/p/DZsNRB8o772/)
- **Led three engineers on outside 3D reconstruction for the Gen5 Camera**, for both the 3D Walkthrough and videos (October 2026). It is in production. I coordinated the work from understanding the product to production, with help from my team lead. I wrote most of the code, from the camera poses (structure from motion and bundle adjustment) to the training, reviewed and merged the other engineers' code, and made the release. [Outside video](https://www.instagram.com/p/DgaFXZWInQc/), [3D Walkthrough](https://www.instagram.com/p/DgNehZBIr6F/)
- **Mentored a junior engineer.** Our training has used their denser LiDAR depth since October 2026.
- **Built the looped drone video**, one virtual flight per room. I developed the algorithm that plans the camera path: it looks for good views and joins the best ones into one smooth closed loop between the walls and the furniture. I suggested the idea at the February 2026 hackathon, it was approved, and I built it with designers, product, front-end and back-end. It is a product now. [Looped drone video](https://www.instagram.com/p/Dd9ODBVIHhE/)
- **Optimized the training of our 3D reconstruction.** Our full pipeline went from 2 h 30 min to 1 h 30 min. One of my changes made training 8.6 % faster on an RTX 3090 at the same quality. I made most of the pipeline's releases from September to November 2026.
- **Constant research on how to improve Gaussian splatting.** I read new papers, try ideas in our training and test what works and what does not. Results so far include a strategy for pruning and relocating Gaussians, built on the team's earlier work, and regularizers that improve the quality of the reconstruction. In July 2026 tests, one part of the strategy and two other training changes together gave 13 to 16 % fewer Gaussians at equal or better quality.
- **Implemented Taming 3DGS (Mallick et al., 2024) and Analytic-Splatting (Liang et al., 2024) from the papers.** For Analytic-Splatting I wrote the CUDA forward and backward kernels in our gsplat fork. We use Analytic-Splatting for downsampling.
- **Made our Rust/wgpu splat viewer embeddable, so other apps can control it** (May 2026). Built an experiment runner where an AI agent starts and tracks trainings on a local GPU, and the first version of an MCP server (Node.js) for our task board.

### Verba, Jeweler, self-employed

November 2024 to June 2025

Jewelry making and direct work with customers.

### Verba, Amateur Jeweler, self-employed

Riga, May 2023 to June 2024

Started making jewelry.

## Skills

- **With people.** Teamwork, problem solving, communication, curiosity, leadership, product development.
- **3D.** Gaussian splatting with gsplat (MCMC, pruning and relocation, custom CUDA kernels), 3D reconstruction, computer vision, structure from motion and bundle adjustment with COLMAP, equirectangular and fisheye camera models, LiDAR depth priors.
- **Machine learning.** PyTorch, deep learning, neural networks, CNNs, GANs, VAEs, transformers.
- **Programming.** Python, C++, CUDA, Rust/wgpu, JavaScript/three.js, Java, SQL, R, Dart/Flutter, algorithms, data structures.
- **Mathematics and finance.** Statistics, probability, econometrics, time series and economic forecasting, Monte Carlo simulation, numerical analysis, differential equations, financial engineering, financial analysis, data analysis.
- **Tools.** Linux, Docker, Git and GitLab CI, AWS S3, Node.js (MCP servers), high-performance computing, Microsoft Excel.
- **Security.** SIEM, incident response, intrusion detection, risk management.
- **Craft.** Jewelry making, work with customers.
- **Languages.** Latvian, English, Russian.

## Education

### Riga Technical University, Professional Bachelor, Financial Engineering

September 2024 to June 2028 (expected)

Probability, statistics, stochastic analysis, Monte Carlo methods, econometrics, numerical analysis, differential equations, algorithms, data structures, databases.

### AI Talent Program, Ponder

October 2024 to July 2025

84 hours of Python, C++, mathematics and AI, with mentors from industry: neural networks, CNNs, GANs, VAEs, transformers. It led to my job at Giraffe360. [Certificate](https://ilyaeis.github.io/certificates/#ai-talent)

### Riga State Classical Gymnasium, programming and mathematics track

2021 to 2024

Took part in state mathematics olympiads and the Small Mathematics University (University of Latvia).

## Certificates

- [AI Talent Program](https://ilyaeis.github.io/certificates/#ai-talent), Liepāja Technology Cluster, July 2025. 84 hours: Python, C++, mathematics for AI and neural networks.
- [Forecasting Economic Processes](https://ilyaeis.github.io/certificates/#forecasting), Riga Technical University, June 2025. 160 hours, 6 ECTS, exam grade 8. Regression, ARIMA, GARCH, VAR and ARDL, with the last tasks on a high-performance computing system.
- [Youthpass, Erasmus+](https://ilyaeis.github.io/certificates/#youthpass), Asociatia CPDIS, April 2025. Five days in Vatra Dornei, Romania, with 28 youth workers from six countries. We made a board game, Deeper into the Forest.
- [Google Cybersecurity](https://ilyaeis.github.io/certificates/#google-cybersecurity), Coursera, October 2024. 170 hours. Python, Linux, SQL, SIEM tools and intrusion detection, with hands-on labs.

## Code

Side projects and coursework are on [github.com/ilyaeis](https://github.com/ilyaeis) (C++, Python, JavaScript).
