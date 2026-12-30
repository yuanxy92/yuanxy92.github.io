export interface NewsLink {
  label: string;
  href: string;
}

export interface NewsItem {
  date: string;
  html: string;
  links?: NewsLink[];
  /** Show the small red "new" dot */
  fresh?: boolean;
}

const LAB = 'https://xiaoyunyuan.net/projects';

export const recentNews: NewsItem[] = [
  {
    date: 'Dec 16, 2026',
    fresh: true,
    html: 'Our paper <strong>BeyondFusion: Self-Aligned Latent Diffusion for Calibration-Free Infrared Super-Resolution and Infrared-Visible Fusion</strong> has been accepted by <strong>IEEE TPAMI</strong>.',
    links: [
      { label: 'Project page', href: `${LAB}/beyondfusion/` },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2607.24110' },
    ],
  },
  {
    date: 'Dec 16, 2026',
    fresh: true,
    html: 'To test AI models, I built <strong>AI fit</strong>, a lightweight, AI-powered fitness tracking app. Feedback and PRs are welcome!',
    links: [{ label: 'AI fit', href: 'http://aifit.xiaoyunyuan.net/' }],
  },
  {
    date: 'Aug 25, 2026',
    fresh: true,
    html: 'We have released the project page and code for <strong>PAGS: Autofocusing Photoacoustic Tomography via Speed-of-Sound-Adaptive Gaussian Splatting</strong>.',
    links: [
      { label: 'Project page', href: `${LAB}/pags/` },
      { label: 'GitHub', href: 'https://github.com/work-submit/PAGS' },
    ],
  },
  {
    date: 'Aug 15, 2026',
    fresh: true,
    html: 'We have released the code and arXiv paper for <strong>Engram-E2VID: Reference-Based Event-to-Video Reconstruction via Generative Activation of Appearance Engrams</strong>.',
    links: [
      { label: 'Project page', href: `${LAB}/engram-e2vid/` },
      { label: 'GitHub', href: 'https://github.com/work-submit/Engram-E2Vid' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.05728' },
    ],
  },
  {
    date: 'Jul 31, 2026',
    fresh: true,
    html: 'We have released the code for <strong>BeyondFusion: Self-Aligned Latent Diffusion for Calibration-Free Infrared Super-Resolution and Infrared-Visible Fusion</strong>.',
    links: [
      { label: 'Project page', href: `${LAB}/beyondfusion/` },
      { label: 'GitHub', href: 'https://github.com/work-submit/3MTI/tree/extension' },
    ],
  },
  {
    date: 'Jul 2, 2026',
    fresh: true,
    html: 'We have released the code, model, and dataset for <strong>ShareVerse: Multi-Agent Consistent Video Generation for Shared World Modeling</strong>.',
    links: [
      { label: 'Project page', href: `${LAB}/shareverse/` },
      { label: 'GitHub', href: 'https://github.com/sjbixiitu/shareverse' },
      { label: 'Model', href: 'https://huggingface.co/sjbixiitu/shareverse_model' },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sjbixiitu/shareverse_data' },
    ],
  },
  {
    date: 'Jun 16, 2026',
    fresh: true,
    html: 'Our paper <strong>"A skin-conformal rigid-in-soft array-based imaging system"</strong> is now officially published online in <strong>Nature Communications</strong>. The details are now available, and the paper can be accessed directly from the project page or the journal page.',
    links: [
      { label: 'Project page', href: `${LAB}/skinsight/` },
      { label: 'Paper', href: 'https://www.nature.com/articles/s41467-026-74257-9' },
    ],
  },
  {
    date: 'Jun 9, 2026',
    fresh: true,
    html: 'We have just open-sourced the code for <strong>LUCID: Learning Unified Control for Image Deflaring and Exposure Mastery in Nighttime Photography</strong> on GitHub. You can also access the project page for more details.',
    links: [
      { label: 'Project page', href: `${LAB}/lucid/` },
      { label: 'GitHub', href: 'https://github.com/frakenation/LUCID' },
    ],
  },
  {
    date: 'May 25, 2026',
    fresh: true,
    html: 'We just launched <strong>RL Flappy Bird</strong>, an interactive open-source web lab for visualizing Reinforcement Learning (a study aid for our AI1201 students!).',
    links: [
      { label: 'Play here', href: 'https://rlbird.xiaoyunyuan.net/' },
      { label: 'GitHub', href: 'https://github.com/yuanxy92/rl-flappybird' },
    ],
  },
  {
    date: 'Mar 31, 2026',
    fresh: true,
    html: 'Our paper <strong>"LUCID: Learning Unified Control for Image Deflaring and Exposure Mastery in Nighttime Photography"</strong> has been accepted by <strong>SIGGRAPH 2026</strong>. Congratulations to first author Tingyu Yang (杨庭语, SJTU 大三).',
    links: [{ label: 'Project page', href: `${LAB}/lucid/` }],
  },
  {
    date: 'Feb 21, 2026',
    fresh: true,
    html: 'Our paper <strong>"3M-TI: High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion"</strong> has been accepted by <strong>CVPR 2026</strong>. Special congratulations to undergraduate Junzhe Wan (万骏哲, SJTU 大四) and Ph.D. candidate Minchong Chen.',
    links: [{ label: 'Code & data', href: `${LAB}/3m-ti/` }],
  },
  {
    date: 'Sep 4, 2025',
    html: 'Our paper <strong>"Integrated lithium niobate photonics for sub-angstrom snapshot spectroscopy"</strong> has been accepted by <strong>Nature 2025</strong>.',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41586-025-09591-x' }],
  },
  {
    date: 'Jul 31, 2025',
    html: 'Our paper <strong>"GBR: Generative Bundle Refinement for High-fidelity Gaussian Splatting with Enhanced Mesh Reconstruction"</strong> has been accepted by <strong>IEEE Trans. on CSVT 2025</strong>.',
    links: [{ label: 'Project page', href: 'https://gbrnvs.github.io/' }],
  },
  {
    date: 'Jun 26, 2025',
    html: 'Our paper <strong>"DMDiff: Degradation-Modeled Multipath Diffusion for Tunable Metalens Photography"</strong> has been accepted by <strong>ICCV 2025</strong>. Special congratulations to undergraduate Jiayi Zhu (朱嘉熠, SJTU 大三) and Ph.D. candidate Feiyu Ji.',
    links: [{ label: 'Project page', href: 'https://dmdiff.github.io/' }],
  },
];

export const archivedNews: NewsItem[] = [
  {
    date: 'Nov 11, 2024',
    html: 'I joined the Artificial Intelligence Institute, Shanghai Jiao Tong University as an associate professor.',
    links: [{ label: 'Visit Institute', href: 'https://ai.sjtu.edu.cn/' }],
  },
  {
    date: 'Mar 9, 2024',
    html: 'Our paper <strong>"SPECAT: SPatial-spEctral Cumulative-Attention Transformer for High-Resolution Hyperspectral Image Reconstruction"</strong> has been accepted by <strong>CVPR 2024</strong>.',
    links: [
      {
        label: 'Paper',
        href: 'https://openaccess.thecvf.com/content/CVPR2024/html/Yao_SPECAT_SPatial-spEctral_Cumulative-Attention_Transformer_for_High-Resolution_Hyperspectral_Image_Reconstruction_CVPR_2024_paper.html',
      },
    ],
  },
  {
    date: 'Jan 24, 2024',
    html: 'Our paper <strong>"Photonic neuromorphic architecture for tens-of-task lifelong learning"</strong> has been accepted by <strong>Light: Science &amp; Applications</strong>.',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41377-024-01395-4' }],
  },
  {
    date: 'Oct 25, 2023',
    html: 'Our paper <strong>"Training large-scale optoelectronic neural networks with dual-neuron optical-artificial learning"</strong> has been accepted by <strong>Nature Communications</strong>.',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41467-023-42984-y' }],
  },
];
