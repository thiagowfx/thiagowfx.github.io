---
title: "From Arch Linux to OS X: Part #2: Small stuff"
date: 2015-09-09T01:05:36-03:00
draft: true
tags:
  - dev
  - legacy
  - macos
---

[Previous]({{< ref path="2015-09-05-from-arch-linux-to-os-x-part-1" lang="en" >}}) post.

## Habilite um password para o *firmware*

Dica rápida: reinicie o seu OS X em modo de *recovery* (reinicie e logo depois
segure cmd+R). De lá, abra o menu "Firmware password utility" (ou algo do tipo),
e finalmente escolha uma senha. Analogia: é como se fosse uma senha de BIOS em
PCs. Isso evita que alguém boote a partir de um pen-drive ou tente entrar no
modo de recovery sem que a senha seja conhecida. O que significa que, por
exemplo, se o seu computador for roubado, então nada poderá ser feito com ele
até que (a) a senha seja descoberta ou (b) o Mac seja levado à uma Apple Store.
Isso é uma **excelente** forma de segurança.

## FileVault e Guest Mode

Quando o FileVault está habilitado, o Guest Mode se reduz essencialmente ao
Safari. Isso significa que a única coisa que o "guest" pode fazer é navegar na
Internet. Se o guest for um ladrão e você tiver habilitado o *Find My Mac,*
então você terá também a oportunidade de rastrear o seu aparelho, ou
eventualmente deletar todos os dados do mesmo e coisas do tipo.

## Open applications from the terminal

Exemplo:

```shell
$ touch hello.cpp
$ open -a TextMate hello.cpp
```

Para ver mais: man open.

## Instalando o gdb no OS X 10.10 ou 10.11

<http://ntraft.com/installing-gdb-on-os-x-mavericks/>

Ótimo guia, inclusive para entender um pouco como funciona a Keychain do OS X.

## Instalando o Valgrind no OS X 10.10 ou 10.11

<https://stackoverflow.com/questions/26564125/yosemite-and-valgrind>

*HEAD* = development version. É como instalar um pacote -git do AUR no Arch.

## PATH Variable

Também é uma boa ideia ver qual é o conteúdo da variável PATH do seu sistema
(printenv PATH ou echo $PATH). No meu caso, precisei adicionar /usr/local/sbin
no arquivo de configuração do meu *shell,* para que fosse possível rodar alguns
programas tais como *mtr* e *iftop*.
