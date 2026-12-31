export interface PubLink {
  label: string;
  href: string;
}

export interface Pub {
  slug: string;
  title: string;
  /** Optional link applied to the title */
  titleHref?: string;
  /** Author list as HTML, with <b> for Xiaoyun Yuan and ✉ / * markers kept as text */
  authorsHtml: string;
  /** Venue line, e.g. "IEEE TPAMI, accepted" */
  venue: string;
  /** Short extra note shown after the venue, e.g. "arXiv:2612.12441" or "(Score: 6, 6, 6)" */
  note?: string;
  links: PubLink[];
  /** Thumbnail under /mypaper/paper_icon/ */
  thumb: string;
}

const LAB = 'https://xiaoyunyuan.net/projects';

export const recentPubs: Pub[] = [
  {
    slug: 'clemens',
    title: 'CLEMENS: Controllable Learning for Multi-Degradation Image Restoration and Enhancement with Selectivity',
    titleHref: `${LAB}/clemens/`,
    authorsHtml: 'Qiyu Yang, Fayang Liu, Tingyu Yang, Yuchen Zhang, Yuan Cheng, <b>Xiaoyun Yuan✉</b>',
    venue: 'arXiv 2026',
    note: 'arXiv:2612.12441',
    thumb: '/mypaper/paper_icon/clemens.jpg',
    links: [
      { label: 'Project page', href: `${LAB}/clemens/` },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.12441' },
    ],
  },
  {
    slug: 'ledet',
    title: 'LeDet: Low-Latency Event-Wise Detection of Small Objects',
    titleHref: `${LAB}/ledet/`,
    authorsHtml: 'Feiyu Ji, Tianxiang Huang, Xiaojun Wei, Lei Han, Mengqi Ji, Xiaokang Yang, <b>Xiaoyun Yuan✉</b>',
    venue: 'arXiv 2026',
    note: 'arXiv:2612.12418',
    thumb: '/mypaper/paper_icon/ledet.jpg',
    links: [
      { label: 'Project page', href: `${LAB}/ledet/` },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.12418' },
    ],
  },
  {
    slug: 'pags',
    title: 'PAGS: Autofocusing Photoacoustic Tomography via Speed-of-Sound-Adaptive Gaussian Splatting',
    titleHref: `${LAB}/pags/`,
    authorsHtml: 'Jiarui Ge, Jintao Ma, Bangxu Fan, Jinyan Zhang, Xiaokang Yang, Shuai Na✉, <b>Xiaoyun Yuan✉</b>',
    venue: 'Visual Intelligence, accepted',
    thumb: '/mypaper/paper_icon/pags_teaser.webp',
    links: [
      { label: 'Project page', href: `${LAB}/pags/` },
      { label: 'Code', href: 'https://github.com/work-submit/PAGS' },
    ],
  },
  {
    slug: 'engram-e2vid',
    title: 'Engram-E2VID: Reference-Based Event-to-Video Reconstruction via Generative Activation of Appearance Engrams',
    titleHref: 'https://arxiv.org/abs/2608.05728',
    authorsHtml: 'Feiyu Ji, Xiang Li, Hao Ma, Tianxiang Huang, Qingxin Lu, Mengqi Ji, Lei Han, Xiaokang Yang, <b>Xiaoyun Yuan✉</b>',
    venue: 'arXiv 2026',
    note: 'arXiv:2608.05728',
    thumb: '/mypaper/paper_icon/engram_e2vid.png',
    links: [
      { label: 'Project page', href: `${LAB}/engram-e2vid/` },
      { label: 'Code', href: 'https://github.com/work-submit/Engram-E2Vid' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.05728' },
    ],
  },
  {
    slug: 'beyondfusion',
    title: 'BeyondFusion: Self-Aligned Latent Diffusion for Calibration-Free Infrared Super-Resolution and Infrared-Visible Fusion',
    titleHref: 'https://ieeexplore.ieee.org/document/11857021/',
    authorsHtml: 'Minchong Chen*, <b>Xiaoyun Yuan*✉</b>, Minyu Cao, Jianing Zhang, Jun Zhang, Shuyang Liu✉, Xiaokang Yang',
    venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI) 2026',
    note: 'arXiv:2607.24110',
    thumb: '/mypaper/paper_icon/beyondfusion.png',
    links: [
      { label: 'Project page', href: `${LAB}/beyondfusion/` },
      { label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11857021/' },
      { label: 'Data & model', href: 'https://pan.sjtu.edu.cn/web/share/365c881396aeeafd63269b1ca4ca1f6f' },
      { label: 'Code', href: 'https://github.com/work-submit/3MTI/tree/extension' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2607.24110' },
    ],
  },
  {
    slug: 'fsdvs',
    title: 'FS-DVS: A Frequency-Selective Dynamic Visual Sensing Paradigm for Enhancing Information Completeness',
    titleHref: `${LAB}/fsdvs/`,
    authorsHtml: 'Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan✉</b>',
    venue: 'arXiv 2026',
    note: 'arXiv:2606.06856',
    thumb: '/mypaper/paper_icon/fsdvs.png',
    links: [
      { label: 'Project page', href: `${LAB}/fsdvs/` },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.06856' },
    ],
  },
  {
    slug: 'skinsight',
    title: 'A skin-conformal rigid-in-soft array-based imaging system',
    titleHref: 'https://www.nature.com/articles/s41467-026-74257-9',
    authorsHtml: '<b>Xiaoyun Yuan*</b>, Jianing Zhang*, Youhai Liu, Yichen Wang, Lu Fang✉',
    venue: 'Nature Communications 2026',
    thumb: '/mypaper/paper_icon/skinsight_teaser.jpg',
    links: [
      { label: 'Project page', href: `${LAB}/skinsight/` },
      { label: 'Paper', href: 'https://www.nature.com/articles/s41467-026-74257-9' },
    ],
  },
  {
    slug: 'lucid',
    title: 'LUCID: Learning Unified Control for Image Deflaring and Exposure Mastery in Nighttime Photography',
    titleHref: `${LAB}/lucid/`,
    authorsHtml: 'Tingyu Yang, Yuan Cheng, <b>Xiaoyun Yuan✉</b>',
    venue: 'SIGGRAPH 2026',
    thumb: '/mypaper/paper_icon/lucid_logo.png',
    links: [
      { label: 'Project page', href: `${LAB}/lucid/` },
      { label: 'GitHub', href: 'https://github.com/frakenation/LUCID' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.06901' },
    ],
  },
  {
    slug: 'shareverse',
    title: 'ShareVerse: Multi-Agent Consistent Video Generation for Shared World Modeling',
    titleHref: `${LAB}/shareverse/`,
    authorsHtml: 'Jiayi Zhu, Jianing Zhang, Yiying Yang, Wei Cheng, <b>Xiaoyun Yuan✉</b>',
    venue: 'arXiv 2026',
    note: 'arXiv:2603.02697',
    thumb: '/mypaper/paper_icon/Arxiv_carla.jpg',
    links: [
      { label: 'Project page', href: `${LAB}/shareverse/` },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2603.02697' },
    ],
  },
  {
    slug: '3m-ti',
    title: '3M-TI: High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion',
    titleHref: 'https://github.com/work-submit/3MTI',
    authorsHtml: 'Minchong Chen*, <b>Xiaoyun Yuan*✉</b>, Junzhe Wan, Jianing Zhang, Jun Zhang',
    venue: 'CVPR 2026',
    note: 'arXiv:2511.19117',
    thumb: '/mypaper/paper_icon/3mti.jpg',
    links: [
      { label: 'Project page', href: `${LAB}/3m-ti/` },
      { label: 'Code', href: 'https://github.com/work-submit/3MTI' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2511.19117' },
    ],
  },
  {
    slug: 'nature2025',
    title: 'Integrated lithium niobate photonics for sub-ångström snapshot spectroscopy',
    titleHref: 'https://www.nature.com/articles/s41586-025-09591-x',
    authorsHtml: 'Zhiyang Yao*, Shuyang Liu*, Yingce Wang*, <b>Xiaoyun Yuan</b>, Lu Fang✉',
    venue: 'Nature 2025',
    thumb: '/mypaper/paper_icon/nature_2025.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41586-025-09591-x' }],
  },
  {
    slug: 'dmdiff',
    title: 'Degradation-Modeled Multipath Diffusion for Tunable Metalens Photography',
    titleHref: 'https://dmdiff.github.io/',
    authorsHtml: 'Jianing Zhang, Jiayi Zhu, Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan✉</b>',
    venue: 'ICCV 2025 Highlight',
    note: '(Score: 6, 6, 6)',
    thumb: '/mypaper/paper_icon/iccv_2025.jpg',
    links: [
      { label: 'Project page', href: 'https://dmdiff.github.io/' },
      { label: 'Paper', href: 'https://arxiv.org/abs/2506.22753' },
      { label: 'Code', href: 'https://github.com/yuanxy92/DMDiff_ICCV2025' },
      { label: 'Data', href: 'https://pan.sjtu.edu.cn/web/share/ebafd0ff28a601db09b58744a5b914d1' },
    ],
  },
  {
    slug: 'gbr',
    title: 'GBR: Generative Bundle Refinement for High-fidelity Gaussian Splatting with Enhanced Mesh Reconstruction',
    titleHref: 'https://gbrnvs.github.io/',
    authorsHtml: 'Jianing Zhang, Yuchao Zheng, Ziwei Li, Qionghai Dai, <b>Xiaoyun Yuan✉</b>',
    venue: 'IEEE TCSVT 2025',
    note: 'arXiv:2412.05908',
    thumb: '/mypaper/paper_icon/csvt2025_GBR.jpg',
    links: [
      { label: 'Project page', href: 'https://gbrnvs.github.io/' },
      { label: 'Paper', href: 'https://arxiv.org/abs/2412.05908' },
    ],
  },
];

export const journalPubs: Pub[] = [
  {
    slug: 'nc2023',
    title: 'Training large-scale optoelectronic neural networks with dual-neuron optical-artificial learning',
    titleHref: 'https://www.nature.com/articles/s41467-023-42984-y',
    authorsHtml: '<b>Xiaoyun Yuan</b>, Yong Wang, Zhihao Xu, Tiankuang Zhou, Lu Fang✉',
    venue: "Nature Communications 2023, Editors' Highlight",
    thumb: '/mypaper/paper_icon/nc_2023.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41467-023-42984-y' }],
  },
  {
    slug: 'nbme2022',
    title: 'Massively parallel functional photoacoustic computed tomography of the human brain',
    titleHref: 'https://www.nature.com/articles/s41551-021-00735-8',
    authorsHtml:
      'Shuai Na*, Jonathan J. Russin*, Li Lin*, <b>Xiaoyun Yuan*</b>, Peng Hu, Kay B. Jann, Lirong Yan, Konstantin Maslov, Junhui Shi, Danny J. Wang, Charles Y. Liu✉, Lihong V. Wang✉',
    venue: 'Nature Biomedical Engineering 2022',
    thumb: '/mypaper/paper_icon/nbme_2022.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41551-021-00735-8' }],
  },
  {
    slug: 'light2022',
    title: 'A multichannel optical computing architecture for advanced machine vision',
    titleHref: 'https://www.nature.com/articles/s41377-022-00945-y',
    authorsHtml: 'Zhihao Xu*, <b>Xiaoyun Yuan*</b>, Tiankuang Zhou, Lu Fang✉',
    venue: "Light: Science & Applications 2022, Editors' Highlight",
    thumb: '/mypaper/paper_icon/light_2022.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41377-022-00945-y' }],
  },
  {
    slug: 'nc2021',
    title: 'High-speed three-dimensional photoacoustic computed tomography for preclinical research and clinical translation',
    titleHref: 'https://www.nature.com/articles/s41467-021-21232-1',
    authorsHtml:
      'Li Lin*, Peng Hu*, Xin Tong*, Shuai Na*, Rui Cao, <b>Xiaoyun Yuan</b>, David C. Garrett, Junhui Shi, Konstantin Maslov, Lihong V. Wang✉',
    venue: 'Nature Communications 2021',
    thumb: '/mypaper/paper_icon/nc_2021.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41467-021-21232-1' }],
  },
  {
    slug: 'light2021',
    title: 'A modular hierarchical array camera',
    titleHref: 'https://www.nature.com/articles/s41377-021-00485-x',
    authorsHtml: '<b>Xiaoyun Yuan*</b>, Mengqi Ji*, Jiamin Wu, David J. Brady, Qionghai Dai, Lu Fang✉',
    venue: 'Light: Science & Applications 2021, Cover Article',
    thumb: '/mypaper/paper_icon/light_2021.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41377-021-00485-x' }],
  },
  {
    slug: 'light2024',
    title: 'Photonic neuromorphic architecture for tens-of-task lifelong learning',
    titleHref: 'https://www.nature.com/articles/s41377-024-01395-4',
    authorsHtml:
      'Yuan Cheng*, Jianing Zhang*, Tiankuang Zhou, Yuyan Wang, Zhihao Xu, <b>Xiaoyun Yuan</b>, Lu Fang✉',
    venue: 'Light: Science & Applications 2024',
    thumb: '/mypaper/paper_icon/light_2024.jpg',
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41377-024-01395-4' }],
  },
  {
    slug: 'pami2021',
    title: 'GigaMVS: a benchmark for ultra-large-scale gigapixel-level 3D reconstruction',
    titleHref: 'https://ieeexplore.ieee.org/abstract/document/9547729',
    authorsHtml:
      'Jianing Zhang*, Jinzhi Zhang*, Shi Mao*, Mengqi Ji, Guangyu Wang, Zequn Chen, Tian Zhang, <b>Xiaoyun Yuan</b>, Qionghai Dai, Lu Fang✉',
    venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (PAMI) 2021',
    thumb: '/mypaper/paper_icon/pami_gigamvs.jpg',
    links: [
      { label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/9547729' },
      { label: 'Dataset page', href: 'https://gigavision.cn/data/news?nav=GigaMVS%20RAWDATA&type=nav&t=1731982252980' },
    ],
  },
  {
    slug: 'csvt2017',
    title: 'Magic glasses: from 2D to 3D',
    titleHref: 'https://ieeexplore.ieee.org/abstract/document/9547729',
    authorsHtml: '<b>Xiaoyun Yuan*</b>, Difei Tang*, Yebin Liu, Qing Ling, Lu Fang✉',
    venue: 'IEEE Transactions on Circuits and Systems for Video Technology (CSVT) 2017',
    thumb: '/mypaper/paper_icon/csvt_2017.jpg',
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/9547729' }],
  },
];

export const conferencePubs: Pub[] = [
  {
    slug: 'cvpr2024',
    title: 'SPECAT: SPatial-spEctral Cumulative-Attention Transformer for High-Resolution Hyperspectral Image Reconstruction',
    titleHref:
      'https://openaccess.thecvf.com/content/CVPR2024/html/Yao_SPECAT_SPatial-spEctral_Cumulative-Attention_Transformer_for_High-Resolution_Hyperspectral_Image_Reconstruction_CVPR_2024_paper.html',
    authorsHtml: 'Zhiyang Yao, Shuyang Liu, <b>Xiaoyun Yuan</b>, Lu Fang✉',
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) 2024',
    thumb: '/mypaper/paper_icon/cvpr_2024.jpg',
    links: [
      {
        label: 'Paper',
        href: 'https://openaccess.thecvf.com/content/CVPR2024/html/Yao_SPECAT_SPatial-spEctral_Cumulative-Attention_Transformer_for_High-Resolution_Hyperspectral_Image_Reconstruction_CVPR_2024_paper.html',
      },
    ],
  },
  {
    slug: 'cvpr2020',
    title: 'PANDA: A gigapixel-level human-centric video dataset',
    titleHref:
      'https://openaccess.thecvf.com/content_CVPR_2020/html/Wang_PANDA_A_Gigapixel-Level_Human-Centric_Video_Dataset_CVPR_2020_paper.html',
    authorsHtml:
      'Xueyang Wang*, Xiya Zhang*, Yinheng Zhu*, Yuchen Guo*, <b>Xiaoyun Yuan</b>, Liuyu Xiang, Zerun Wang, Guiguang Ding, David Brady, Qionghai Dai, Lu Fang✉',
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) 2020',
    thumb: '/mypaper/paper_icon/cvpr_panda.jpg',
    links: [
      {
        label: 'Paper',
        href: 'https://openaccess.thecvf.com/content_CVPR_2020/html/Wang_PANDA_A_Gigapixel-Level_Human-Centric_Video_Dataset_CVPR_2020_paper.html',
      },
      { label: 'Dataset page', href: 'https://gigavision.cn/data/news?nav=DataSet%20Panda&type=nav&t=1731982080864' },
    ],
  },
  {
    slug: 'iccvp2020',
    title: 'Multiscale-VR: Multiscale gigapixel 3D panoramic videography for virtual reality',
    titleHref: 'https://ieeexplore.ieee.org/abstract/document/9105244',
    authorsHtml:
      'Jianing Zhang*, Tianyi Zhu*, Anke Zhang*, <b>Xiaoyun Yuan*</b>, Zihan Wang, Sebastian Beetschen, Lan Xu, Xing Lin, Qionghai Dai, Lu Fang✉',
    venue: 'IEEE International Conference on Computational Photography (ICCP) 2020',
    thumb: '/mypaper/paper_icon/iccp_2020.jpg',
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/9105244' }],
  },
  {
    slug: 'iccvp2017',
    title: 'Multiscale gigapixel video: A cross resolution image matching and warping approach',
    titleHref: 'https://ieeexplore.ieee.org/abstract/document/7951481',
    authorsHtml: '<b>Xiaoyun Yuan</b>, Lu Fang✉, Qionghai Dai, David J. Brady, Yebin Liu✉',
    venue: 'IEEE International Conference on Computational Photography (ICCP) 2017',
    thumb: '/mypaper/paper_icon/iccp_2017.jpg',
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/7951481' }],
  },
];
