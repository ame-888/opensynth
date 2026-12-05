---
title: "Linux"
slug: "linux"
summary: "Family of open-source Unix-like operating systems built around the Linux kernel, initiated by Linus Torvalds in 1991 and widely deployed across servers, supercomputers, mobile devices, and embedded hardware."
category: "Technology & Computing"
subcategory: "Computing & Software"
quality: "Monograph"
notability: "Cornerstone"
tags:
  - "Operating Systems"
  - "Open Source"
  - "Free Software"
  - "Unix"
  - "Kernel"
lastUpdated: "2026-12-05"
featured: false
infobox:
  subtitle: "Unix-like operating system family"
  image: "/images/articles/linux.svg"
  imageAlt: "Illustration of Tux, a seated black-and-white penguin with yellow beak and feet, the official mascot of the Linux kernel"
  caption: "Tux the penguin, the official mascot of the Linux kernel, originally drawn by Larry Ewing in 1996 (Wikimedia Commons)."
  Creator: "[[Linus Torvalds]]"
  First Announced: "August 25, 1991"
  Initial Release: "September 17, 1991 (0.01)"
  License: "GNU General Public License v2"
  Core Ecosystem: "Linux kernel and [[GNU]] utilities"
  Governance: "The Linux Foundation"
references:
  - title: "What would you like to see most in minix?"
    url: "https://lwn.net/2001/0823/a/lt-announcement.php3"
    date: "1991-08-25"
    publisher: "comp.os.minix (archived by LWN.net)"
  - title: "Linux kernel licensing rules"
    url: "https://docs.kernel.org/process/license-rules.html"
    date: "2024"
    publisher: "The Linux Kernel Organization"
  - title: "HOWTO do Linux kernel development"
    url: "https://docs.kernel.org/process/howto.html"
    date: "2024"
    publisher: "The Linux Kernel Organization"
  - title: "Frequently asked questions"
    url: "https://www.kernel.org/faq.html"
    date: "2026-11-12"
    publisher: "The Linux Kernel Organization"
  - title: "About Debian"
    url: "https://www.debian.org/intro/about"
    date: "2025-04-04"
    publisher: "The Debian Project"
  - title: "Linux Runs All of the World's Fastest Supercomputers"
    url: "https://www.linuxfoundation.org/blog/blog/linux-runs-all-of-the-worlds-fastest-supercomputers"
    date: "2017-11-20"
    publisher: "The Linux Foundation"
  - title: "Linux kernel release 6.x README"
    url: "https://www.kernel.org/doc/html/v6.6/admin-guide/README.html"
    date: "2023"
    publisher: "The Linux Kernel Organization"
  - title: "What is Linux?"
    url: "https://www.linux.com/what-is-linux/"
    date: "2024"
    publisher: "The Linux Foundation (Linux.com)"
---

**Linux** is a family of open-source, Unix-like operating systems built around the Linux kernel, first developed in 1991 by Finnish computer science student [[Linus Torvalds]]. Originally created as a personal hobby project for Intel 386 personal computers, the kernel was combined with system utilities and compilers from the [[GNU]] Project to form a complete, freely redistributable operating system.

Distributed in numerous tailored packages known as distributions, Linux has become foundational infrastructure across modern computing. It powers the vast majority of public cloud workloads, web servers, and internet infrastructure, every supercomputer on the TOP500 ranking, and billions of mobile and embedded devices through derivatives such as Android.

## Origins

In 1991, while studying at the University of Helsinki, Torvalds purchased an Intel 80386 personal computer and grew dissatisfied with the restrictive licensing and limited features of MINIX, an educational Unix-like operating system written by Andrew S. Tanenbaum.[1][7] Seeking a free Unix-style environment on his own hardware, Torvalds began writing a terminal emulator and task-switching kernel from scratch in April 1991.[1]

On August 25, 1991, Torvalds posted an announcement to the [[Usenet]] newsgroup `comp.os.minix`, soliciting feature suggestions and describing his project in modest terms: "I'm doing a (free) operating system (just a hobby, won't be big and professional like gnu) for 386(486) AT clones."[1] In the same post, he noted that he had already ported the GNU Bourne-Again Shell (`bash`) and the GNU C Compiler (`gcc`) to run atop his prototype, and predicted—inaccurately, as later events showed—that the code would never be portable beyond 386 hardware or support anything other than AT hard disks.[1]

### Release and licensing

Torvalds uploaded version 0.01 of the kernel to a Finnish university FTP server in September 1991, where administrator Ari Lemmke placed it in a directory named `linux`.[7] Early releases carried a custom license prohibiting commercial redistribution, but in 1992 Torvalds relicensed the Linux kernel under the GNU General Public License version 2 (GPL-2.0).[2][4] This copyleft license required anyone distributing modified binaries to make corresponding source code available under the same terms, encouraging collaborative contributions from both volunteers and commercial hardware vendors.[2][7] Linux kernel version 1.0 was released in March 1994.[7]

## Relationship with GNU

A complete operating system requires not only a kernel to manage hardware, memory, and scheduling, but also system libraries, compilers, shells, and user-space utilities.[5] Since 1983, Richard Stallman and the Free Software Foundation had been developing the GNU Project to create a free Unix-compatible operating system, completing critical components such as `gcc`, the GNU C Library, and `bash`, while their planned kernel, GNU Hurd, remained unfinished.[5][7]

Pairing Torvalds's kernel with GNU userland software produced a fully functional free Unix-like system.[5][7] Because GNU components form a large share of traditional desktop and server installations, the Free Software Foundation advocates referring to the combined operating system as **GNU/Linux**, reserving "Linux" strictly for the kernel itself.[5] In mainstream industry and technical usage, however, "Linux" is widely used for both the kernel and the broader family of distributions built on it, including systems such as Android that pair the Linux kernel with non-GNU user spaces.[5][7]

## Architecture and development

The Linux kernel is a Unix-like monolithic kernel implementing true multitasking, virtual memory, shared libraries, demand loading, and IPv4/IPv6 networking, while supporting dynamically loadable kernel modules so device drivers and filesystems can be added without recompiling the core image.[2][3][7] Written predominantly in C with architecture-specific assembly and optional Rust support, the kernel moved far beyond its initial 32-bit x86 design and has been ported to dozens of hardware architectures including ARM, PowerPC, MIPS, SPARC, RISC-V, and IBM S/390 mainframes.[6][7]

### Development model

Kernel development follows an open, distributed hierarchy coordinated through public mailing lists and the Git distributed version control system, which Torvalds created in 2005 specifically to manage Linux kernel source history.[3] Subsystem maintainers review and integrate patches into specialized trees, which are tested in the `linux-next` integration branch before being submitted to Torvalds's mainline tree during periodic merge windows.[3]

The scale of this collaboration grew far beyond its hobbyist origins. By 2017, the Linux Foundation reported that more than 15,000 developers had contributed to the kernel, with thousands of lines added, modified, or removed every day.[6] Institutional stewardship is supported by the Linux Foundation, formed in 2007 through the merger of the Open Source Development Labs and the Free Standards Group, which sponsors Torvalds's full-time maintenance work and coordinates corporate open-source collaboration.[6][8]

## Distributions and adoption

Rather than distributing a single monolithic product, vendors and volunteer communities assemble the Linux kernel with user-space tools, package managers, and desktop environments into **distributions** (or distros) tailored to distinct audiences.[5][8] Prominent examples include Debian—which packages tens of thousands of free software programs around the APT package manager—alongside Ubuntu, Fedora, Red Hat Enterprise Linux, SUSE Linux Enterprise, and Arch Linux.[5][8]

During the late 1990s and 2000s, Linux became a cornerstone of internet servers powering the [[World Wide Web]], valued for its stability, customizability, and open-source licensing.[8] In high-performance computing, Linux steadily displaced proprietary Unix variants; by November 2017, all 500 systems on the TOP500 list of the world's fastest supercomputers ran Linux, a 100 percent share it retained in subsequent rankings.[6] In the same period, Linux powered roughly 90 percent of public cloud workloads and 90 percent of IBM's top mainframe customers, while Google's Android extended the Linux kernel to billions of smartphones and mobile devices worldwide.[6][8]
