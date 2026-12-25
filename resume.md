# Ilja Safronovs

R&D engineer in 3D reconstruction (Gaussian splatting) at Giraffe360. Riga, Latvia.

[ilya.safronos@gmail.com](mailto:ilya.safronos@gmail.com) | [ilyaeis.github.io](https://ilyaeis.github.io/) | [LinkedIn](https://www.linkedin.com/in/ilja-safronovs) | [GitHub](https://github.com/ilyaeis)

I am a life-long student. I enjoy learning, solving problems and exploring. At Giraffe360 I work on Gaussian splatting: our pipeline takes 360° panoramas, fisheye images and LiDAR scans of a home and turns them into a 3D scene, and that scene into video. I write PyTorch and CUDA, read new papers, and do a lot of the R in R&D. I also study financial engineering, because I wanted to learn much more about maths and finance.

## Experience

### Giraffe360, Junior Software Engineer in the R&D team

Riga, July 2025 to present

- **Fixed blurry windows, outdoor views and mirrors in our 3D videos.** I found the cause and changed our training code until the haze and floaters were gone. Builds on the team's earlier window masks. Default in all Giraffe360 Gaussian splat videos since June 2026. [Before and after](https://www.instagram.com/p/DZsNRB8o772/)
- **Led the outside 3D reconstruction for the Gen5 Camera, with three engineers** (October 2026), now in production. I ran the communication between the engineers, from understanding the product to building it and getting it ready for production; my team lead helped. Most of the code is mine, from the camera poses (SfM and bundle adjustment) to the training recipe; I reviewed and merged theirs and cut the release. [Outside drone video](https://www.instagram.com/p/DgaFXZWInQc/)
- **Improved the reconstruction behind the 3D Walkthrough.** Before the outside project, I also mentored a junior engineer; their denser LiDAR depth has been our depth prior since October 2026. [3D Walkthrough](https://www.instagram.com/p/DgNehZBIr6F/)
- **Looped drone video**, one virtual flight per room. It started as my idea at the February 2026 hackathon. I wrote the camera path and reworked the video pipeline; the look was worked out with the designers. It is a product now. [Looped drone video](https://www.instagram.com/p/Dd9ODBVIHhE/)
- **Our full 3D pipeline went from 2 h 30 min to 1 h 30 min**, even after new steps were added. A large part of that is my work. Training alone got 8.6 % faster on an RTX 3090 at the same quality, by dropping a per-step opacity cull. I made most of the pipeline's releases from September to November 2026.
- **Our training defaults use my Gaussian pruning and relocation rules** (January to July 2026), inside an MCMC training strategy. They build on the team's influence tracking: a Gaussian that adds little to the renders gets pruned or relocated. In July 2026 tests, one of these rules and two other training changes together gave 13 to 16 % fewer Gaussians at equal or better quality.
- **Implemented Taming 3DGS (Mallick et al., 2024) and Analytic-Splatting (Liang et al., 2024) from the papers.** For Analytic-Splatting I wrote the CUDA forward and backward kernels in our gsplat fork. We use it for downsampling.
- **Made our Rust/wgpu splat viewer embeddable, so other apps can control it** (May 2026). Built an experiment runner where an AI agent starts and tracks trainings on a local GPU, and the first version of an MCP server (Node.js) for our task board.

### Verba, Jeweler, self-employed

November 2024 to June 2025

Jewelry making and direct work with customers.

### Verba, Amateur Jeweler, self-employed

Riga, May 2023 to June 2024

My first jewelry work.

## Skills

- **With people.** Teamwork, problem solving, communication, curiosity, leadership.
- **3D.** Gaussian splatting with gsplat (MCMC, pruning and relocation, custom CUDA kernels), 3D reconstruction, computer vision, structure from motion and bundle adjustment with COLMAP, equirectangular and fisheye camera models, LiDAR depth priors.
- **Machine learning.** PyTorch, deep learning, neural networks, CNNs, GANs, VAEs, transformers.
- **Programming.** Python, C++, CUDA, Rust/wgpu, JavaScript/three.js, Java, SQL, R, Dart/Flutter, algorithms, data structures.
- **Maths and finance.** Statistics, probability, econometrics, time series and economic forecasting, Monte Carlo simulation, numerical analysis, differential equations, financial engineering, financial analysis, data analysis.
- **Tools.** Linux, Docker, Git and GitLab CI, AWS S3, Node.js (MCP servers), high-performance computing, Microsoft Excel.
- **Security.** SIEM, incident response, intrusion detection, risk management.
- **Craft.** Jewelry making, understanding what a customer needs.
- **Languages.** Latvian, English, Russian.

## Education

### Riga Technical University, Professional Bachelor, Financial Engineering

September 2024 to June 2028 (expected)

Probability, statistics, stochastic analysis, Monte Carlo methods, econometrics, numerical analysis, differential equations, algorithms, data structures, databases.

### AI Talent Program, Ponder

October 2024 to July 2025

84 hours of Python, C++, maths and AI, with mentors from industry: neural networks, CNNs, GANs, VAEs, transformers. That is how I got to Giraffe360. [Certificate](https://ilyaeis.github.io/certificates/#ai-talent)

### Riga State Classical Gymnasium, programming and mathematics track

2021 to 2024

State mathematics olympiads. Small Mathematics University (University of Latvia).

## Certificates

- [AI Talent Program](https://ilyaeis.github.io/certificates/#ai-talent), Liepāja Technology Cluster, July 2025. 84 hours: Python, C++, maths for AI and neural networks.
- [Forecasting Economic Processes](https://ilyaeis.github.io/certificates/#forecasting), Riga Technical University, June 2025. 160 hours, 6 ECTS, exam grade 8. Regression, ARIMA, GARCH, VAR and ARDL, with the last tasks on a high-performance computing system.
- [Youthpass, Erasmus+](https://ilyaeis.github.io/certificates/#youthpass), Asociatia CPDIS, April 2025. Five days in Vatra Dornei, Romania, with 28 youth workers from six countries. We made a board game, Deeper into the Forest.
- [Google Cybersecurity](https://ilyaeis.github.io/certificates/#google-cybersecurity), Coursera, October 2024. 170 hours. Python, Linux, SQL, SIEM tools and intrusion detection, with hands-on labs.

## Code

Side projects and coursework are on [github.com/ilyaeis](https://github.com/ilyaeis) (C++, Python, JavaScript).
