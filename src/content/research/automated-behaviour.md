---
title: Automated, open behaviour
question: How can we measure learning in mice at scale, reproducibly and with less stress?
summary: Mice live in groups and train themselves, 24/7, in the Training Village, our open platform. Video tracking and latent-state models read out what they do and which strategy they use.
image: /images/gallery/behavior-poster.webp
imageAlt: Video frame of a mouse with tracked body parts in the behavioural arena
order: 5
keywords: [Training Village, Open hardware, DeepLabCut, GLM-HMM, Wireless optogenetics]
people: [hernando-vergara, nuo-dong]
collaborators:
  - "[Jaime de la Rocha](https://braincircuitsbehavior.org/), IDIBAPS"
  - "Alexandre Hyafil, Centre de Recerca Matemàtica"
---
Studying learning requires many animals trained consistently over weeks. With the de la Rocha lab we developed the **[Training Village](https://doi.org/10.7554/eLife.111110.1)**, an open-source, affordable and fully automated system in which groups of mice live in enriched arenas and individually train in cognitive tasks around the clock, without handling.

In our lab we have extended it with **wireless optogenetics**, **head-mounted inertial sensors** and a **motor-matched cross-modal task**, in which mice make the same movements guided either by sounds or by lights. Because only the sound-guided choices depend on the tail of the striatum, this task lets us separate signals specific to the learned association from general movement signals.

We track body posture with markerless video tracking and segment behaviour into its components, and we use latent-state models to infer the strategy each animal follows trial by trial. Hardware designs, code and data are released openly.
