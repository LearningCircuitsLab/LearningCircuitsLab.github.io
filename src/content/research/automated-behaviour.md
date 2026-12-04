---
title: Automated, open behaviour
question: How can we follow learning as it unfolds, in many animals and over months?
summary: Mice live in groups and train themselves, around the clock, in the Training Village, our open platform. We add wireless optogenetics and use video tracking and latent-state models to read out what they do and which strategy they use.
image: /images/resources/training-village-illustration.webp
imageAlt: Drawing of the Training Village, two home cages joined by a corridor to an operant box, with mice moving freely between them
order: 3
keywords: [Training Village, Open hardware, DeepLabCut, GLM-HMM, Wireless optogenetics]
people: [hernando-vergara, nuo-dong]
collaborators:
  - "[Jaime de la Rocha](https://www.clinicbarcelona.org/profesionales/jaime-de-la-rocha), Brain Circuits and Behavior Lab, IDIBAPS"
  - "[Jeffrey Erlich](https://www.sainsburywellcome.org/groups/erlich-lab), Sainsbury Wellcome Centre, UCL: wireless optogenetics with [OptoGrid](https://github.com/erlichlab/optogrid)"
  - "[Alexandre Hyafil](https://ahyafil.github.io/), Centre de Recerca Matemàtica"
---
Studying learning requires many animals trained consistently over weeks. With the de la Rocha lab we developed the **[Training Village](https://doi.org/10.7554/eLife.111110.1)**, an open-source, affordable and fully automated system in which groups of mice live in enriched arenas and individually train in cognitive tasks around the clock, without handling.

In our lab we have extended it with **wireless optogenetics**, using the open [OptoGrid](https://github.com/erlichlab/optogrid) system developed by Jeffrey Erlich's lab, so that we can switch specific circuits on and off while mice train on their own. We also add **head-mounted inertial sensors**, and tasks in which mice make the same movements guided either by sounds or by lights, so that we can compare how different senses drive the same behaviour.

We track body posture with markerless video tracking and segment behaviour into its components, and we use latent-state models to infer the strategy each animal follows trial by trial. Hardware designs, code and data are released openly: see our [Resources](/resources/).
