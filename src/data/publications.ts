// Publication list shown on the homepage.
//
// Media for each entry (files live in /public, paths are relative to site root):
//   image: thumbnail / poster, 16:10 (e.g. 800x500 jpg). Always set this.
//   video: optional short loop (3–8s, ~640px wide, muted, < 2MB mp4).
//          When set, it autoplays muted & looped once scrolled into view,
//          and `image` is used as the poster while it loads.
//
// Compress a clip for the homepage with:
//   ffmpeg -i in.mp4 -ss 0 -t 6 -vf "scale=640:-2,fps=24" -an \
//     -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart public/pubs/xxx.mp4

export interface PubLink {
  label: string;
  url?: string;   // omit for links that are not out yet ("coming soon")
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  tldr?: string;
  image: string;
  video?: string;
  featured?: boolean;   // highlighted card with a badge (PAN 2)
  links: PubLink[];
}

export const publications: Publication[] = [
  {
    title: "PAN 2: Joint Conceptual and Perceptual Modeling Enables World Simulation and Simulative Reasoning",
    featured: true,
    authors: "PAN Team",
    venue: "Institute of Foundation Models, MBZUAI, 2026",
    tldr: "A general-purpose world model: given an observation and actions described in text, it simulates the outcome as a video of up to 20 seconds. A language model writes the next world state as a structured, time-grounded description, and a 29B diffusion model renders it.",
    image: "/pubs/pan2.jpg",
    video: "/pubs/pan2.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.38268" },
      { label: "blog", url: "https://ifm.ai/blog/pan2/" },
      { label: "website", url: "https://ifm.ai/pan/" },
      { label: "code", url: "https://github.com/ifm-ai/PAN2" },
      { label: "weights", url: "https://huggingface.co/IFM/PAN2" }
    ]
  },
  {
    title: "NoSeam: Exposing a Detection Gap in Whole-Frame Person Editing",
    authors: "Yanan Wang*, Tianyi Wang*, Shengcai Liao, Guangyi Liu, Khaled Shuaib, Xiaodan Liang",
    venue: "Preprint, 2026",
    tldr: "Face-forgery detectors look for the seam left when a generated face is pasted back into a real frame. Editors like VACE and UniVideo regenerate the whole frame and leave none. NoSeam edits the same real clips both ways and scores 29 detectors: the four strongest drop from 67.2% to 21.9% recall on whole-frame head swaps.",
    image: "/pubs/noseam.jpg",
    video: "/pubs/noseam.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2612.22751" },
      { label: "website", url: "https://yanan-wang-cs.github.io/NoSeam/" },
      { label: "code", url: "https://github.com/Yanan-Wang-cs/NoSeam" },
      { label: "dataset", url: "https://huggingface.co/datasets/yananwang-MBZUAI/NoSeam" }
    ]
  },
  {
    title: "MemCWM: Memory for Revisits in Code World Models",
    authors: "Duy Le Dinh Anh, Tingting Liao, Dequan Yang, Xuezhi Liang, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "A code world model already knows the depth of every pixel. MemCWM uses it to read back what the renderer drew before, so places look the same when the camera returns, even minutes later. No added attention tokens or trainable module; consistency LPIPS drops from .542 to .474 at 8% extra cost.",
    image: "/pubs/memcwm.jpg",
    video: "/pubs/memcwm.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2612.06486" },
      { label: "website", url: "https://leduy99.github.io/MemCWM/" },
      { label: "code", url: "https://github.com/leduy99/MemCWM" }
    ]
  },
  {
    title: "Actions Without Reasons: Filling the Reasoning Gap in a Large-Scale Public Dataset of Real Coding-Agent Trajectories",
    authors: "Qin Wang, Afsoun Owji, Hang Yin, Guangyi Liu",
    venue: "NeurIPS 2026 Workshop on Transitioning from Pre-Training to Post-Training",
    tldr: "Over 82% of turns in real coding-agent trajectories carry no reasoning. A writer sees the context and the kind of the next action, not its arguments, and the rationale under which a frozen student best predicts the true action is kept. We release Trajector-SWE-20K, 20,000 consented, redacted sessions.",
    image: "/pubs/awr.jpg",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2612.02919" },
      { label: "code", url: "https://github.com/PublicAI01/action-grounded-reasoning" },
      { label: "dataset", url: "https://huggingface.co/datasets/publicai-dev/Trajector-SWE-20K" }
    ]
  },
  {
    title: "Training-Time Partial Visual Evidence in World-Action Models: An Empirical Study",
    authors: "Haoran Ding, Wen Yang, Tianyu Liu, Dong An, Yoshihiko Nakamura, Guangyi Liu, Anqing Duan",
    venue: "Preprint, 2026",
    tldr: "Hiding parts of the camera images while training a world-action model makes the policy robust to new backgrounds, lighting and distractors. Structured occlusion on every view lifts real-robot success under four visual shifts from 15.3% to 68.0%.",
    image: "/pubs/seeless.jpg",
    video: "/pubs/seeless.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.41666" },
      { label: "website", url: "https://mrdinghr.github.io/see-less-act-better/" }
    ]
  },
  {
    title: "Simulator-as-Proxy World Model for Robot Manipulation",
    authors: "Tingting Liao, Mingjia Huo, Hao Li, Zhengzhong Liu, Eric P. Xing, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "From the first frame, a rule-based simulator moves the robot and nearby objects, and a video model renders the result. The arm follows this proxy, and the simulated objects cut missed pick-ups from 54% to 38%.",
    image: "/pubs/simpwm.jpg",
    video: "/pubs/simpwm.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.32786" },
      { label: "website", url: "https://sim-pwm.pages.dev" },
      { label: "code", url: "https://github.com/TingtingLiao/SimPWM" }
    ]
  },
  {
    title: "Point Dynamics as Proxy for Robotic World Models",
    authors: "Dong An, Tianyu Liu, Haoran Ding, Wen Yang, Anqing Duan, Zhengzhong Liu, Eric P. Xing, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "Robotic world models follow the action, but the objects they touch often don't. We simulate how scene points move in 3D, then let the video model render that motion — cutting object motion error by 8.6% on DROID and 8.1% on a real bimanual robot, with no loss in image quality.",
    image: "/pubs/pointdyn.jpg",
    video: "/pubs/pointdyn.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.25946" },
      { label: "website", url: "https://marsaki.github.io/point-dynamics-proxy/" },
      { label: "code" }
    ]
  },
  {
    title: "GameScrub: Learning HUD Removal from Real Gameplay with Recovered Targets",
    authors: "Mohammad Areeb Qazi, Yiyan Hu, Yanan Wang, Xuezhi Liang, Xin Li, Fan Yang, Xin Gao, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "Instead of pasting synthetic HUDs onto clean footage, we keep real gameplay as the input and recover a clean target by inpainting only the HUD. Trained on these pairs, a mask-free video editor removes 90% of HUD elements on real clips, against 59% for the strongest prior method, in 11 denoising steps.",
    image: "/pubs/gamescrub.jpg",
    video: "/pubs/gamescrub.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.27547" },
      { label: "website", url: "https://areeb2735.github.io/gamescrub/" },
      { label: "code", url: "https://github.com/MBZUAI-IFM/GameScrub" },
      { label: "weights", url: "https://huggingface.co/mohammadareebqazi/GameScrub" }
    ]
  },
  {
    title: "Streaming Code World Model",
    authors: "Tingting Liao, Guangyi Liu",
    venue: "Open-source project, 2026",
    tldr: "Code World Model is slow and its proxy code was never released. We open-source a complete proxy pipeline and turn MiniMax-H3 into a causal, 4-step streaming model: each chunk is generated from the live proxy in ~5 s on one H200, 9× faster than 35-step sampling.",
    image: "/pubs/scwm.jpg",
    video: "/pubs/scwm.mp4",
    links: [
      { label: "code", url: "https://github.com/TingtingLiao/streaming-code-world-model" },
      { label: "proxy code", url: "https://github.com/guangyliu/open-code-world-model" },
      { label: "checkpoints", url: "https://huggingface.co/Luffuly/streaming-code-world-model" }
    ]
  },
  {
    title: "Memorizon: Training World Models Beyond Their Context Window",
    authors: "Tingting Liao, Xuezhi Liang, Hao Li, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "Trains world models on minutes-long spans that contain both visits to a place, while each chunk attends only to a small bank of retrieved frames — so revisited places stay consistent at bounded cost.",
    image: "/pubs/memorizon.jpg",
    video: "/pubs/memorizon.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2610.00544" },
      { label: "website", url: "https://tingtingliao.github.io/memorizon/" },
      { label: "code", url: "https://github.com/TingtingLiao/memorizon" },
      { label: "weights", url: "https://huggingface.co/Luffuly/memorizon" }
    ]
  },
  {
    title: "LOCI: Spatial Linear Memory for Streaming World Models",
    authors: "Ji Xia, Tingting Liao, Xuezhi Liang, Hao Li, Guangyi Liu",
    venue: "Preprint, 2026",
    tldr: "A hybrid spatial memory for video world models — camera-conditioned recurrent linear memory plus a cache of past observations — that reproduces revisited places more faithfully and streams long videos at constant memory.",
    image: "/pubs/loci.jpg",
    video: "/pubs/loci.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2609.40222" },
      { label: "website", url: "https://xiaji2021.github.io/LOCI/" },
      { label: "code", url: "https://github.com/xiaji2021/LOCI" },
      { label: "dataset", url: "https://huggingface.co/datasets/sum0214/LOCI-revisit-data" }
    ]
  },
  {
    title: "Prospective Forcing: Learning to Look Ahead for Autoregressive Long Video Diffusion",
    authors: "Yifan Shen, Yewei Xia, Gongxu Luo, Peiyuan Zhu, Boyang Sun, Zhenhao Chen, Guangyi Liu, Guangyi Chen, Kun Zhang",
    venue: "Preprint, 2026",
    tldr: "Adds lightweight heads that predict several future chunks at once, so an autoregressive video generator learns to look ahead: longer videos stay consistent, and accepted predictions skip backbone passes to speed up sampling.",
    image: "/pubs/pforcing.jpg",
    video: "/pubs/pforcing.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2610.14654" },
      { label: "website", url: "https://sanshuiii.github.io/ProspectiveForcing/" },
      { label: "code", url: "https://github.com/sanshuiii/ProspectiveForcing" }
    ]
  },
  {
    title: "Mind the RefGAP: Correcting Reference Attention in Diffusion-Based Visual Editing",
    authors: "Yanan Wang, Shengcai Liao, Guangyi Liu, Xiaodan Liang",
    venue: "Preprint, 2026",
    tldr: "Diffusion editors give the reference image surprisingly little attention; RefGAP is a training-free correction of reference attention that improves reference fidelity across seven image/video editors.",
    image: "/pubs/refgap.jpg",
    video: "/pubs/refgap.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2609.35708" },
      { label: "website", url: "https://yanan-wang-cs.github.io/RefGAP/" }
    ]
  },
  {
    title: "DirectSwap: Paired, Mask-Free Video Head Swapping with Full-Reference Evaluation",
    authors: "Yanan Wang, Shengcai Liao, Panwen Hu, Xin Li, Fan Yang, Guangyi Liu, Xiaodan Liang",
    venue: "Preprint, 2026",
    tldr: "Builds HeadSwapBench, the first cross-identity paired dataset for video head swapping, and trains a mask-free model that replaces the whole head while keeping pose, expression and scene.",
    image: "/pubs/directswap.jpg",
    video: "/pubs/directswap.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2512.09417" },
      { label: "website", url: "https://yanan-wang-cs.github.io/DirectSwap/" },
      { label: "code", url: "https://github.com/Yanan-Wang-cs/DirectSwap" }
    ]
  },
  {
    title: "Character Mixing for Video Generation",
    authors: "Tingting Liao, Chongjian Ge, Guangyi Liu, Hao Li, Yi Zhou",
    venue: "NeurIPS 2026",
    tldr: "Lets characters from different worlds (e.g. cartoon and live-action) interact naturally in one generated video while keeping their identity and style.",
    image: "/pubs/mimix.jpg",
    video: "/pubs/mimix.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2510.05093" },
      { label: "code", url: "https://github.com/TingtingLiao/mimix" },
      { label: "website", url: "https://tingtingliao.github.io/mimix/" }
    ]
  },
  {
    title: "ActionEQA: Action Interface for Embodied Question Answering",
    authors: "Tianwei Bao, Qineng Wang, Kangrui Wang, Mingkai Deng, Guangyi Liu, Jiayuan Mao, Lawrence Birnbaum, Zhiting Hu, Eric P. Xing, Zhaoran Wang, Manling Li",
    venue: "TMLR 2026",
    tldr: "An embodied QA benchmark probing whether VLMs can bridge high-level instructions and low-level physical actions.",
    image: "/pubs/actioneqa.jpg",
    video: "/pubs/actioneqa.mp4",
    links: [
      { label: "OpenReview", url: "https://openreview.net/forum?id=HY2ruqdMt4" },
      { label: "website", url: "https://actioneqa.github.io/" }
    ]
  },
  {
    title: "World Reasoning Arena",
    authors: "PAN Team: Qiyue Gao, Kun Zhou, Jiannan Xiang, Zihan Liu, Dequan Yang, Junrong Chen, Arif Ahmad, Cong Zeng, Ganesh Bannur, Xinqi Huang, Zheqi Liu, Yi Gu, Yichi Yang, Guangyi Liu, Zhiting Hu, Zhengzhong Liu, Eric P. Xing",
    venue: "Technical Report, 2026",
    tldr: "A benchmark that evaluates world models on action-following fidelity, long-horizon forecasting, and simulative reasoning & planning — beyond next-frame visual quality.",
    image: "/pubs/wr-arena.jpg",
    video: "/pubs/wr-arena.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2603.25887" },
      { label: "code", url: "https://github.com/MBZUAI-IFM/WR-Arena" }
    ]
  },
  {
    title: "PAN: A World Model for General, Interactable, and Long-Horizon World Simulation",
    authors: "PAN Team",
    venue: "Technical Report, 2025",
    tldr: "A general world model that simulates how the world evolves under natural-language actions, staying coherent over long horizons.",
    image: "/pubs/pan.jpg",
    video: "/pubs/pan.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2511.09057" },
      { label: "X (Twitter)", url: "https://x.com/guangyi_l/status/1989450577127117179?s=20" },
      { label: "Forbes", url: "https://www.forbes.com/sites/patrickmoorhead/2025/11/13/the-pan-world-model-from-mbzuai-aims-to-elevate-ai-simulation/" }
    ]
  },
  {
    title: "Voila: Voice-Language Foundation Models for Real-Time Autonomous Interaction and Voice Role-Play",
    authors: "Yemin Shi*, Yu Shu*, Siwei Dong*, Guangyi Liu*, Jaward Sesay, Jingwen Li, Zhiting Hu",
    venue: "Technical Report, 2025",
    tldr: "End-to-end voice-language models for full-duplex, low-latency spoken conversation and voice role-play.",
    image: "/pubs/voila.jpg",
    video: "/pubs/voila.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2505.02707" },
      { label: "code", url: "https://github.com/maitrix-org/Voila" },
      { label: "website", url: "https://voila.maitrix.org/" },
      { label: "demo", url: "https://hf.co/spaces/maitrix-org/Voila-demo" }
    ]
  },
  {
    title: "Unified Generation, Reconstruction, and Representation: Generalized Diffusion with Adaptive Latent Encoding-Decoding",
    authors: "Guangyi Liu, Yu Wang, Zeyu Feng, Qiyu Wu, Liping Tang, Yuan Gao, Zhen Li, Shuguang Cui, Julian McAuley, Eric P. Xing, Zichao Yang, Zhiting Hu",
    venue: "ICML 2024",
    tldr: "Generalizes diffusion with learnable encoders/decoders so one model handles generation, reconstruction, and representation across text, images, and proteins.",
    image: "/pubs/gdm.jpg",
    video: "/pubs/gdm.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2402.19009" },
      { label: "code", url: "https://github.com/guangyliu/EDDPM" }
    ]
  },
  {
    title: "Pandora: Towards General World Model with Natural Language Actions and Video States",
    authors: "Jiannan Xiang*, Guangyi Liu*, Yi Gu*, Qiyue Gao, Yuting Ning, Yuheng Zha, Zeyu Feng, Tianhua Tao, Shibo Hao, Yemin Shi, Zhengzhong Liu, Eric P. Xing, Zhiting Hu",
    venue: "Technical Report, 2024",
    tldr: "A hybrid autoregressive-diffusion world model that generates video states and can be controlled with free-text actions at any time.",
    image: "/pubs/pandora.jpg",
    video: "/pubs/pandora.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2406.09455" },
      { label: "code", url: "https://github.com/maitrix-org/Pandora" },
      { label: "website", url: "https://world-model.ai" },
      { label: "gallery", url: "https://world-model.maitrix.org/gallery.html" }
    ]
  },
  {
    title: "Composable Text Controls in Latent Space with ODEs",
    authors: "Guangyi Liu, Zeyu Feng, Yuan Gao, Zichao Yang, Xiaodan Liang, Junwei Bao, Xiaodong He, Shuguang Cui, Zhen Li, Zhiting Hu",
    venue: "EMNLP 2023 (Oral Presentation)",
    image: "/pubs/latentops.jpg",
    video: "/pubs/latentops.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2208.00638" },
      { label: "code", url: "https://github.com/guangyliu/LatentOps" }
    ]
  },
  {
    title: "Don't Take It Literally: An Edit-Invariant Sequence Loss for Text Generation",
    authors: "Guangyi Liu, Zichao Yang, Tianhua Tao, Xiaodan Liang, Junwei Bao, Zhen Li, Xiaodong He, Shuguang Cui, Zhiting Hu",
    venue: "NAACL 2022 (Oral Presentation)",
    image: "/pubs/eisl.jpg",
    video: "/pubs/eisl.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2106.15078" },
      { label: "code", url: "https://github.com/guangyliu/EISL" },
      { label: "video", url: "https://aclanthology.org/2022.naacl-main.150.mp4" }
    ]
  },
  {
    title: "Medical-VLBERT: Medical Visual Language BERT for COVID-19 CT Report Generation with Alternate Learning",
    authors: "Guangyi Liu, Yinghong Liao, Fuyu Wang, Bin Zhang, Lu Zhang, Xiaodan Liang, Xiang Wan, Shaolin Li, Zhen Li, Shuixing Zhang, Shuguang Cui",
    venue: "IEEE TNNLS 2021",
    image: "/pubs/medical-vlbert.jpg",
    video: "/pubs/medical-vlbert.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2108.05067" },
      { label: "project", url: "https://covid19ct.github.io/" }
    ]
  },
  {
    title: "Learning to Decouple Relations: Few-Shot Relation Classification with Entity-Guided Attention and Confusion-Aware Training",
    authors: "Yingyao Wang, Junwei Bao, Guangyi Liu, Youzheng Wu, Xiaodong He, Bowen Zhou, Tiejun Zhao",
    venue: "COLING 2020",
    image: "/pubs/fewshot-rc.jpg",
    video: "/pubs/fewshot-rc.mp4",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2010.10894" }
    ]
  }
];

// Where clicking a paper's title or thumbnail goes: its website if it has one,
// otherwise the paper itself.
export function primaryUrl(pub: Publication): string {
  const find = (labels: string[]) => pub.links.find((l) => labels.includes(l.label.toLowerCase()));
  const withUrl = (l?: PubLink) => (l && l.url ? l : undefined);
  return (withUrl(find(["website", "project"])) ?? withUrl(find(["arxiv", "paper", "openreview"])) ??
    pub.links.find((l) => l.url))!.url!;
}
