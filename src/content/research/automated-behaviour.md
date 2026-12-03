---
title: Automated, open behaviour
question: How can we measure learning in mice at scale, reproducibly and with less stress?
summary: Mice live in groups and train themselves, around the clock, in the Training Village, our open platform. We add wireless optogenetics and use video tracking and latent-state models to read out what they do and which strategy they use.
image: /images/resources/training-village-illustration.webp
imageAlt: Drawing of the Training Village, two home cages joined by a corridor to an operant box, with mice moving freely between them
order: 3
keywords: [Training Village, Open hardware, DeepLabCut, GLM-HMM, Wireless optogenetics]
people: [hernando-vergara, nuo-dong]
collaborators:
  - "[Jaime de la Rocha](https://www.braincircuitsbehavior.org/), Brain Circuits and Behavior Lab, IDIBAPS"
  - "[Jeffrey Erlich](https://github.com/erlichlab), Sainsbury Wellcome Centre, UCL: wireless optogenetics with [OptoGrid](https://github.com/erlichlab/optogrid)"
  - "Alexandre Hyafil, Centre de Recerca Matemàtica"
---
Studying learning requires many animals trained consistently over weeks. With the de la Rocha lab we developed the **[Training Village](https://doi.org/10.7554/eLife.111110.1)**, an open-source, affordable and fully automated system in which groups of mice live in enriched arenas and individually train in cognitive tasks around the clock, without handling.

In our lab we have extended it with **wireless optogenetics**, using the open [OptoGrid](https://github.com/erlichlab/optogrid) system developed by Jeffrey Erlich's lab, with whom we collaborate, so that we can switch specific circuits on and off while mice train on their own. We also add **head-mounted inertial sensors** and a **motor-matched cross-modal task**, in which mice make the same movements guided either by sounds or by lights. Because only the sound-guided choices depend on the tail of the striatum, this task lets us separate signals specific to the learned association from general movement signals.

We track body posture with markerless video tracking and segment behaviour into its components, and we use latent-state models to infer the strategy each animal follows trial by trial. Hardware designs, code and data are released openly: see our [Resources](/resources/).
