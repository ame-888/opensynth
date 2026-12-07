---
title: "Linus Torvalds"
slug: "linus-torvalds"
summary: "Linus Torvalds is a Finnish software engineer who began developing the Linux kernel in 1991. The kernel grew from a small personal project into a widely used component of Unix-like operating systems."
category: "People & Biographies"
subcategory: "Technologists"
quality: "Chronicle"
notability: "Landmark"
tags:
  - "Operating Systems"
  - "Linux"
  - "Free Software"
lastUpdated: "2026-12-06"
featured: false
infobox:
  image: "/images/articles/linus-torvalds-illustration.webp"
  imageAlt: "Linus Torvalds speaking at a Linux developers' meeting"
  caption: "Linus Torvalds at the 2008 Linux Kernel Developers Summit in Portland, Oregon."
  imageCredit: "Julien, from Linux Foundation footage · CC BY-SA 3.0"
  imageSource: "https://commons.wikimedia.org/wiki/File:Linus_Torvalds_lks08.jpg"
  subtitle: "Finnish software developer"
  Known for: "Linux kernel and Git"
  First public Linux announcement: "August 1991"
  Early platform: "Intel 386 personal computers"
references:
  - title: "Linux 0.01 historical release archive"
    url: "https://github.com/zavg/linux-0.01/blob/5839d67d5825265fc665c9dc0ec2e767ff47a6dd/README.md"
    date: "2013-10-03"
    publisher: "Linux 0.01 archival mirror"
  - title: "Linux 0.01 scheduler source"
    url: "https://github.com/zavg/linux-0.01/blob/5839d67d5825265fc665c9dc0ec2e767ff47a6dd/kernel/sched.c"
    date: "2013-10-03"
    publisher: "Linus Torvalds, archived by zavg"
  - title: "MicroEMACS release history"
    url: "https://github.com/torvalds/uemacs/blob/325a8e97973729da7d288e6deb49b36afa0b252a/README"
    date: "2026-08-06"
    publisher: "MicroEMACS contributors"
  - title: "What would you like to see most in minix?"
    url: "https://lwn.net/2001/0823/a/lt-announcement.php3"
    date: "1991-08-25"
    publisher: "comp.os.minix (archived by LWN.net)"
  - title: "HOWTO do Linux kernel development"
    url: "https://docs.kernel.org/process/howto.html"
    date: "2024"
    publisher: "The Linux Kernel Organization"
  - title: "How Git began"
    url: "https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git"
    date: "2014-11"
    publisher: "Git project / Pro Git"
---

**Linus Torvalds** is the Finnish software developer who began the [[Linux]] kernel in 1991 and later created Git. His work on Linux developed from a project for a personal computer into coordination of a kernel maintained by many contributors and used in many operating-system distributions.

## Early Linux

Torvalds announced his operating-system project on the MINIX discussion group in August 1991. It targeted computers with the Intel 386 processor and initially depended on existing tools to produce a usable environment. The archive of Linux 0.01 shows how small the first codebase was compared with later kernels. Its scheduler already shows one of the responsibilities of a kernel, deciding how running processes get access to the processor. A full operating environment also needs programs and libraries that use those kernel services.[1][2][4]

The early archives make it possible to see the distinction between an operating-system kernel and the surrounding user programs. Linux 0.01 was released for developers willing to work from source and already using tools available in other environments. A distribution could later bring a compiler, libraries, a shell and installation facilities together for a much wider group of users.[1][2][4]

## Maintenance at scale

Kernel development is divided among maintainers for different areas of the code. Changes proceed through review and integration, with testing and discussion on public lists. Torvalds receives work assembled through such channels for the main development tree. That role differs from writing every component and from packaging one distribution for users. Development procedures document how contributors can submit related changes, address review and keep work traceable across release cycles.[5]

## Git and other projects

Torvalds also published a version of MicroEMACS, a small text editor. In 2005 he started Git in response to the kernel project's need for a replacement version-control system. Git lets contributors maintain local copies of a project's history and exchange changes without relying on a single working copy. It became an independent project used beyond the kernel. The episode illustrates the difference between developing operating-system code and building the coordination tools needed by the people maintaining it.[3][5][6]
