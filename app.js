/* TucanCord - app.js */
(() => {
  'use strict';

  // ==================== I18N ====================
  const LANGS = [
    { code: 'pt-BR', name: 'PortuguÃªs (Brasil)' },
    { code: 'pt-PT', name: 'PortuguÃªs (Portugal)' },
    { code: 'en-US', name: 'English (United States)' },
    { code: 'en-GB', name: 'English (United Kingdom)' },
    { code: 'es', name: 'EspaÃ±ol' },
    { code: 'fr', name: 'FranÃ§ais' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'ru', name: 'Ð ÑƒÑÑÐºÐ¸Ð¹' },
    { code: 'ja', name: 'æ—¥æœ¬èªž' },
    { code: 'ko', name: 'í•œêµ­ì–´' },
    { code: 'zh-CN', name: 'ä¸­æ–‡ç®€ä½“' },
    { code: 'zh-TW', name: 'ä¸­æ–‡ç¹é«”' },
    { code: 'tr', name: 'TÃ¼rkÃ§e' },
    { code: 'pl', name: 'Polski' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'uk', name: 'Ð£ÐºÑ€Ð°Ñ—Ð½ÑÑŒÐºÐ°' },
    { code: 'ar', name: 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©' },
    { code: 'hi', name: 'à¤¹à¤¿à¤¨à¥à¤¦à¥€' },
    { code: 'id', name: 'Bahasa Indonesia' },
    { code: 'vi', name: 'Tiáº¿ng Viá»‡t' },
    { code: 'th', name: 'à¹„à¸—à¸¢' }
  ];

  // Base: Portuguese (Brazil) - full
  const PT = {
    'login.tagline': 'Tudo o que vocÃª ama em apps de comunidade â€” com mais liberdade, mais personalizaÃ§Ã£o e zero paywall.',
    'login.point1': 'Todos os recursos premium, gratuitos para todos.',
    'login.point2': 'PersonalizaÃ§Ã£o total: temas, cores, perfis e sons.',
    'login.point3': 'ModeraÃ§Ã£o, mÃºsica, automaÃ§Ãµes e comunidade nativos.',
    'login.mini1': 'Temas livres', 'login.mini2': 'MÃºsica nativa', 'login.mini3': 'ModeraÃ§Ã£o pro', 'login.mini4': '500 MB uploads',
    'login.welcome': 'Boas-vindas de volta!', 'login.welcomeSub': 'Estamos muito felizes em te ver por aqui.',
    'login.email': 'E-MAIL OU NÃšMERO DE TELEFONE', 'login.password': 'SENHA', 'login.forgot': 'Esqueceu sua senha?',
    'login.enter': 'Entrar', 'login.needAccount': 'Precisando de uma conta?', 'login.register': 'Registre-se',
    'login.downloadTitle': 'Baixar o TucanCord',
    'login.downloadWin': 'Baixar para Windows',
    'login.downloadWinSub': 'EXE + .bat (pacote)',
    'login.downloadAndroid': 'Android (APK)',
    'login.downloadAndroidSoon': 'Em breve',
    'ctx.markRead': 'Marcar como lido',
    'ctx.markUnread': 'Marcar como não lido',
    'ctx.copyText': 'Copiar texto',
    'ctx.copyId': 'Copiar ID',
    'ctx.copyLink': 'Copiar link',
    'ctx.invite': 'Convidar pessoas',
    'ctx.mute': 'Silenciar',
    'ctx.unmute': 'Ativar notificações',
    'ctx.channelSettings': 'Editar canal',
    'ctx.serverSettings': 'Configurações do servidor',
    'ctx.createChannel': 'Criar canal',
    'ctx.leaveServer': 'Sair do servidor',
    'ctx.markServerRead': 'Marcar como lido',
    'ctx.notifSettings': 'Configurações de notificação',
    'ctx.profile': 'Perfil',
    'ctx.mention': 'Mencionar',
    'ctx.messageUser': 'Enviar mensagem',
    'ctx.addFriend': 'Adicionar amigo',
    'ctx.block': 'Bloquear',
    'ctx.copyUserId': 'Copiar ID do usuário',
    'ctx.closeDm': 'Fechar conversa',
    'ctx.pinDm': 'Fixar conversa',
    'ctx.muteDm': 'Silenciar conversa',
    'ctx.hideMuted': 'Ocultar canais silenciados',
    'ctx.editMessage': 'Editar mensagem',
    'ctx.deleteMessage': 'Excluir mensagem',
    'ctx.addReaction': 'Adicionar reação',
    'login.langNote': 'A interface inteira muda instantaneamente. VocÃª pode alterar o idioma depois em ConfiguraÃ§Ãµes.',
    'guide.eyebrow': 'PRIMEIROS PASSOS', 'guide.title': 'Bem-vindo ao TucanCord!',
    'guide.subtitle': 'ConheÃ§a os recursos que tornam o TucanCord diferente. Clique em um item para ir direto atÃ© ele apÃ³s entrar.',
    'guide.footer': 'VocÃª pode rever este guia depois em <strong>ConfiguraÃ§Ãµes &gt; Ajuda &gt; Novidades do TucanCord</strong>. Nada Ã© obrigatÃ³rio.',
    'guide.go': 'Ir para â†’',
    'nav.friends': 'Amigos', 'nav.premiumFree': 'Tudo grÃ¡tis', 'nav.shop': 'Loja de temas',
    'sidebar.search': 'Buscar ou iniciar conversa', 'sidebar.dmTitle': 'MENSAGENS DIRETAS', 'sidebar.channels': 'CANAIS',
    'status.online': 'Online', 'status.idle': 'Ausente', 'status.dnd': 'NÃ£o perturbe', 'status.offline': 'Offline',
    'top.search': 'Buscar',
    'chat.placeholder': 'Conversar em #{channel}', 'chat.hint': 'Dica: use o botÃ£o + para enviar arquivos de atÃ© 500 MB. Tudo grÃ¡tis, sem Nitro.',
    'chat.welcome': 'Bem-vindo(a) a #{channel}!', 'chat.welcomeSub': 'Este Ã© o comeÃ§o do canal #{channel}.',
    'explore.title': 'Explorar servidores', 'explore.subtitle': 'Encontre comunidades incrÃ­veis. Sem paywalls, sem limites artificiais.', 'explore.search': 'Explorar comunidades', 'explore.searchBtn': 'Buscar', 'explore.all': 'Todos', 'explore.games': 'Jogos', 'explore.music': 'MÃºsica', 'explore.study': 'Estudos', 'explore.tech': 'Tecnologia', 'explore.art': 'Arte', 'explore.community': 'Comunidade',
    'find.eyebrow': 'COMUNIDADE', 'find.title': 'Procurar amigos', 'find.subtitle': 'Um mural comunitÃ¡rio para conhecer pessoas com interesses em comum. Cada conta pode ter uma publicaÃ§Ã£o ativa por vez.',
    'find.create': '+ Criar minha publicaÃ§Ã£o', 'find.filter': 'Filtrar por interesse, jogo ou nome...', 'find.anyLang': 'Qualquer idioma', 'find.anyGame': 'Qualquer jogo',
    'find.yourPost': 'Sua publicaÃ§Ã£o', 'find.yourPostDesc': 'Mantenha apenas uma publicaÃ§Ã£o ativa. VocÃª pode apagar e criar outra quando quiser.',
    'find.safety': 'SeguranÃ§a e privacidade', 'find.s1': 'Denuncie e bloqueie com um clique.', 'find.s2': 'Idade Ã© opcional e nunca pÃºblica por padrÃ£o.', 'find.s3': 'Filtros anti-spam e moderaÃ§Ã£o ativa.', 'find.s4': 'VocÃª controla quem pode te adicionar.',
    'find.reco': 'RecomendaÃ§Ãµes para vocÃª', 'find.noPost': 'VocÃª ainda nÃ£o tem uma publicaÃ§Ã£o ativa.', 'find.delete': 'Apagar', 'find.visit': 'Ver perfil', 'find.add': 'Adicionar', 'find.report': 'Denunciar',
    'notif.title': 'NotificaÃ§Ãµes', 'notif.subtitle': 'MenÃ§Ãµes, respostas, eventos e atividades importantes â€” tudo em um sÃ³ lugar.',
    'notif.all': 'Todas', 'notif.mentions': 'MenÃ§Ãµes', 'notif.friends': 'Amigos', 'notif.servers': 'Servidores',
    'act.title': 'Atividades', 'act.subtitle': 'Assista, jogue, ouÃ§a mÃºsica e participe de eventos com amigos â€” direto no TucanCord.',
    'act.music': 'Sala de mÃºsica', 'act.musicDesc': 'OuÃ§a YouTube e playlists em grupo, com fila e votaÃ§Ã£o.',
    'act.watch': 'Assistir juntos', 'act.watchDesc': 'Veja vÃ­deos compatÃ­veis sincronizados com sua galera.',
    'act.games': 'Minijogos', 'act.gamesDesc': 'Jogue minijogos rÃ¡pidos direto na chamada.',
    'act.events': 'Eventos', 'act.eventsDesc': 'Agende reuniÃµes, festas, partidas e transmissÃµes.',
    'act.open': 'Abrir', 'act.activeNow': 'Atividades em tempo real dos amigos',
    'free.title': 'Tudo. GrÃ¡tis. Para todos.', 'free.subtitle': 'No TucanCord nÃ£o existe Nitro, Premium, VIP ou assinatura. Tudo que outros apps trancam atrÃ¡s de pagamento jÃ¡ vem liberado para vocÃª â€” de graÃ§a, para sempre.',
    'shop.title': 'Loja de temas da comunidade', 'shop.subtitle': 'Publique, compartilhe e instale temas criados pela comunidade. Tudo gratuito.',
    'music.eyebrow': 'MÃšSICA NATIVA', 'music.title': 'TucanCord Music', 'music.searchPh': 'Buscar no YouTube ou colar link...', 'music.play': 'Tocar',
    'music.nothing': 'Nada tocando', 'music.nothingSub': 'Busque um vÃ­deo do YouTube ou cole um link para comeÃ§ar.',
    'music.queue': 'Fila', 'music.playlists': 'Playlists', 'music.savePlaylist': 'Salvar playlist',
    'music.foot': 'IntegraÃ§Ã£o nativa inspirada no Jockie Music. ReproduÃ§Ã£o via fontes compatÃ­veis/autorizadas â€” sem contornar DRM.',
    'call.note': 'Chamadas globais com roteamento inteligente â€” funciona entre paÃ­ses, sem restriÃ§Ãµes geogrÃ¡ficas.',
    'settings.search': 'Buscar configuraÃ§Ã£o',
    'settings.group.user': 'CONFIGURAÃ‡Ã•ES DE USUÃRIO', 'settings.group.privacy': 'PRIVACIDADE E SEGURANÃ‡A', 'settings.group.app': 'APP', 'settings.group.server': 'SERVIDOR (ADMIN)', 'settings.group.help': 'AJUDA',
    'settings.account': 'Minha conta', 'settings.profile': 'Meu perfil', 'settings.personalization': 'PersonalizaÃ§Ã£o', 'settings.appearance': 'Temas e aparÃªncia',
    'settings.notifications': 'NotificaÃ§Ãµes', 'settings.sounds': 'Sons', 'settings.accessibility': 'Acessibilidade', 'settings.language': 'Idiomas',
    'settings.privacy': 'Privacidade', 'settings.security': 'SeguranÃ§a', 'settings.connections': 'ConexÃµes', 'settings.friends': 'Amigos',
    'settings.voice': 'Voz e vÃ­deo', 'settings.chat': 'Mensagens e arquivos', 'settings.keybinds': 'Atalhos', 'settings.advanced': 'Ferramentas avanÃ§adas',
    'settings.srvOverview': 'VisÃ£o geral', 'settings.srvRoles': 'Cargos e automaÃ§Ã£o', 'settings.srvModeration': 'ModeraÃ§Ã£o e seguranÃ§a', 'settings.srvLogs': 'Registros (Auditoria)',
    'settings.srvWelcome': 'Boas-vindas e verificaÃ§Ã£o', 'settings.srvAutomations': 'AutomaÃ§Ãµes', 'settings.srvCommunity': 'Comunidade (tickets, sugestÃµes, eventos)',
    'settings.whatsnew': 'Novidades do TucanCord', 'settings.about': 'Sobre o TucanCord', 'settings.logout': 'Sair',
    'common.save': 'Salvar', 'common.cancel': 'Cancelar', 'common.edit': 'Editar', 'common.delete': 'Apagar', 'common.create': 'Criar', 'common.close': 'Fechar', 'common.search': 'Buscar', 'common.enabled': 'Ativado', 'common.disabled': 'Desativado',
    'msg.translate': 'Traduzir', 'msg.reply': 'Responder', 'msg.pin': 'Fixar', 'msg.copy': 'Copiar texto',
    'guide.translateTip': 'Use o botÃ£o ðŸŒ no campo de mensagem ou o menu da mensagem para traduzir.'
  };

  // English base
  const EN = {
    'login.tagline': 'Everything you love about community apps â€” with more freedom, more customization, and zero paywall.',
    'login.point1': 'Every premium feature, free for everyone.',
    'login.point2': 'Total customization: themes, colors, profiles, and sounds.',
    'login.point3': 'Built-in moderation, music, automations, and community tools.',
    'login.mini1': 'Free themes', 'login.mini2': 'Native music', 'login.mini3': 'Pro moderation', 'login.mini4': '500 MB uploads',
    'login.welcome': 'Welcome back!', 'login.welcomeSub': "We're so excited to see you again!",
    'login.email': 'EMAIL OR PHONE NUMBER', 'login.password': 'PASSWORD', 'login.forgot': 'Forgot your password?',
    'login.enter': 'Log In', 'login.needAccount': 'Need an account?', 'login.register': 'Register',
    'login.downloadTitle': 'Download TucanCord',
    'login.downloadWin': 'Download for Windows',
    'login.downloadWinSub': 'EXE + .bat (package)',
    'login.downloadAndroid': 'Android (APK)',
    'login.downloadAndroidSoon': 'Coming soon',
    'ctx.markRead': 'Mark as Read',
    'ctx.markUnread': 'Mark as Unread',
    'ctx.copyText': 'Copy Text',
    'ctx.copyId': 'Copy ID',
    'ctx.copyLink': 'Copy Link',
    'ctx.invite': 'Invite People',
    'ctx.mute': 'Mute',
    'ctx.unmute': 'Unmute',
    'ctx.channelSettings': 'Edit Channel',
    'ctx.serverSettings': 'Server Settings',
    'ctx.createChannel': 'Create Channel',
    'ctx.leaveServer': 'Leave Server',
    'ctx.markServerRead': 'Mark as Read',
    'ctx.notifSettings': 'Notification Settings',
    'ctx.profile': 'Profile',
    'ctx.mention': 'Mention',
    'ctx.messageUser': 'Message',
    'ctx.addFriend': 'Add Friend',
    'ctx.block': 'Block',
    'ctx.copyUserId': 'Copy User ID',
    'ctx.closeDm': 'Close DM',
    'ctx.pinDm': 'Pin DM',
    'ctx.muteDm': 'Mute DM',
    'ctx.hideMuted': 'Hide Muted Channels',
    'ctx.editMessage': 'Edit Message',
    'ctx.deleteMessage': 'Delete Message',
    'ctx.addReaction': 'Add Reaction',
    'login.langNote': 'The entire interface changes instantly. You can change language later in Settings.',
    'guide.eyebrow': 'GETTING STARTED', 'guide.title': 'Welcome to TucanCord!',
    'guide.subtitle': 'Discover what makes TucanCord different. Click an item to jump straight to it after you sign in.',
    'guide.footer': 'You can revisit this guide later in <strong>Settings &gt; Help &gt; What\'s new in TucanCord</strong>. Nothing is mandatory.',
    'guide.go': 'Go to â†’',
    'nav.friends': 'Friends', 'nav.premiumFree': 'All free', 'nav.shop': 'Theme shop',
    'sidebar.search': 'Find or start a conversation', 'sidebar.dmTitle': 'DIRECT MESSAGES', 'sidebar.channels': 'CHANNELS',
    'status.online': 'Online', 'status.idle': 'Idle', 'status.dnd': 'Do Not Disturb', 'status.offline': 'Offline',
    'top.search': 'Search',
    'chat.placeholder': 'Message #{channel}', 'chat.hint': 'Tip: use the + button to upload files up to 500 MB. Everything free, no Nitro.',
    'chat.welcome': 'Welcome to #{channel}!', 'chat.welcomeSub': 'This is the start of the #{channel} channel.',
    'explore.title': 'Explore servers', 'explore.subtitle': 'Find amazing communities. No paywalls, no artificial limits.', 'explore.search': 'Explore communities', 'explore.searchBtn': 'Search', 'explore.all': 'All', 'explore.games': 'Games', 'explore.music': 'Music', 'explore.study': 'Study', 'explore.tech': 'Tech', 'explore.art': 'Art', 'explore.community': 'Community',
    'find.eyebrow': 'COMMUNITY', 'find.title': 'Find friends', 'find.subtitle': 'A community board to meet people with shared interests. Each account can keep one active post at a time.',
    'find.create': '+ Create my post', 'find.filter': 'Filter by interest, game or name...', 'find.anyLang': 'Any language', 'find.anyGame': 'Any game',
    'find.yourPost': 'Your post', 'find.yourPostDesc': 'Keep only one active post. You can delete it and create a new one anytime.',
    'find.safety': 'Safety & privacy', 'find.s1': 'Report and block with one click.', 'find.s2': 'Age is optional and never public by default.', 'find.s3': 'Anti-spam filters and active moderation.', 'find.s4': 'You control who can add you.',
    'find.reco': 'Recommended for you', 'find.noPost': "You don't have an active post yet.", 'find.delete': 'Delete', 'find.visit': 'View profile', 'find.add': 'Add friend', 'find.report': 'Report',
    'notif.title': 'Notifications', 'notif.subtitle': 'Mentions, replies, events and important activity â€” all in one place.',
    'notif.all': 'All', 'notif.mentions': 'Mentions', 'notif.friends': 'Friends', 'notif.servers': 'Servers',
    'act.title': 'Activities', 'act.subtitle': 'Watch, play, listen to music and join events with friends â€” right inside TucanCord.',
    'act.music': 'Music room', 'act.musicDesc': 'Listen to YouTube and playlists together, with queue and voting.',
    'act.watch': 'Watch together', 'act.watchDesc': 'Watch compatible videos in sync with your group.',
    'act.games': 'Minigames', 'act.gamesDesc': 'Play quick minigames right in the call.',
    'act.events': 'Events', 'act.eventsDesc': 'Schedule meetups, parties, matches and streams.',
    'act.open': 'Open', 'act.activeNow': 'Friends activity in real time',
    'free.title': 'Everything. Free. For everyone.', 'free.subtitle': "TucanCord has no Nitro, no Premium, no VIP and no subscriptions. Everything other apps lock behind a paywall is already yours â€” free, forever.",
    'shop.title': 'Community theme shop', 'shop.subtitle': 'Publish, share and install themes made by the community. All free.',
    'music.eyebrow': 'NATIVE MUSIC', 'music.title': 'TucanCord Music', 'music.searchPh': 'Search YouTube or paste a link...', 'music.play': 'Play',
    'music.nothing': 'Nothing playing', 'music.nothingSub': 'Search a YouTube video or paste a link to get started.',
    'music.queue': 'Queue', 'music.playlists': 'Playlists', 'music.savePlaylist': 'Save playlist',
    'music.foot': 'Native integration inspired by Jockie Music. Playback via compatible/authorized sources â€” no DRM circumvention.',
    'call.note': 'Global calls with smart routing â€” works across countries, no geo restrictions.',
    'settings.search': 'Search settings',
    'settings.group.user': 'USER SETTINGS', 'settings.group.privacy': 'PRIVACY & SAFETY', 'settings.group.app': 'APP', 'settings.group.server': 'SERVER (ADMIN)', 'settings.group.help': 'HELP',
    'settings.account': 'My account', 'settings.profile': 'My profile', 'settings.personalization': 'Personalization', 'settings.appearance': 'Themes & appearance',
    'settings.notifications': 'Notifications', 'settings.sounds': 'Sounds', 'settings.accessibility': 'Accessibility', 'settings.language': 'Language',
    'settings.privacy': 'Privacy', 'settings.security': 'Security', 'settings.connections': 'Connections', 'settings.friends': 'Friends',
    'settings.voice': 'Voice & video', 'settings.chat': 'Messages & files', 'settings.keybinds': 'Keybinds', 'settings.advanced': 'Advanced tools',
    'settings.srvOverview': 'Overview', 'settings.srvRoles': 'Roles & automation', 'settings.srvModeration': 'Moderation & safety', 'settings.srvLogs': 'Audit log',
    'settings.srvWelcome': 'Welcome & verification', 'settings.srvAutomations': 'Automations', 'settings.srvCommunity': 'Community (tickets, suggestions, events)',
    'settings.whatsnew': "What's new in TucanCord", 'settings.about': 'About TucanCord', 'settings.logout': 'Log out',
    'common.save': 'Save', 'common.cancel': 'Cancel', 'common.edit': 'Edit', 'common.delete': 'Delete', 'common.create': 'Create', 'common.close': 'Close', 'common.search': 'Search', 'common.enabled': 'Enabled', 'common.disabled': 'Disabled',
    'msg.translate': 'Translate', 'msg.reply': 'Reply', 'msg.pin': 'Pin', 'msg.copy': 'Copy text',
    'guide.translateTip': 'Use the ðŸŒ button in the message box or the message menu to translate.'
  };

  // Additional language overrides (all 22 languages supported; keys fall back to EN then PT)
  const I18N = {
    'pt-BR': PT,
    'pt-PT': { ...PT, 'login.welcome': 'Bem-vindo de volta!', 'login.welcomeSub': 'Estamos muito contentes por te ver por aqui.', 'login.needAccount': 'Precisas de uma conta?', 'login.register': 'Regista-te', 'chat.hint': 'Dica: usa o botÃ£o + para enviar ficheiros atÃ© 500 MB. Tudo grÃ¡tis, sem Nitro.', 'find.subtitle': 'Um mural comunitÃ¡rio para conhecer pessoas com interesses em comum. Cada conta pode manter uma publicaÃ§Ã£o ativa de cada vez.' },
    'en-US': EN,
    'en-GB': { ...EN, 'login.welcomeSub': "We're so pleased to see you again!", 'settings.personalization': 'Personalisation' },
    'es': { ...EN,
      'login.tagline':'Todo lo que amas de las apps de comunidad â€” con mÃ¡s libertad, mÃ¡s personalizaciÃ³n y cero muros de pago.',
      'login.point1':'Todas las funciones premium, gratis para todos.','login.point2':'PersonalizaciÃ³n total: temas, colores, perfiles y sonidos.','login.point3':'ModeraciÃ³n, mÃºsica, automatizaciones y comunidad nativos.',
      'login.mini1':'Temas libres','login.mini2':'MÃºsica nativa','login.mini3':'ModeraciÃ³n pro','login.mini4':'Subidas de 500 MB',
      'login.welcome':'Â¡Hola de nuevo!','login.welcomeSub':'Â¡Nos alegra mucho verte por aquÃ­!','login.email':'CORREO ELECTRÃ“NICO O TELÃ‰FONO','login.password':'CONTRASEÃ‘A','login.forgot':'Â¿Olvidaste tu contraseÃ±a?','login.enter':'Iniciar sesiÃ³n','login.needAccount':'Â¿Necesitas una cuenta?','login.register':'Registrarse','login.langNote':'Toda la interfaz cambia al instante. Puedes cambiar el idioma despuÃ©s en Ajustes.',
      'guide.eyebrow':'PRIMEROS PASOS','guide.title':'Â¡Bienvenido a TucanCord!','guide.subtitle':'Descubre lo que hace diferente a TucanCord. Haz clic en un elemento para ir directo a Ã©l despuÃ©s de entrar.','guide.footer':'Puedes volver a ver esta guÃ­a en <strong>Ajustes &gt; Ayuda &gt; Novedades de TucanCord</strong>. Nada es obligatorio.','guide.go':'Ir a â†’',
      'nav.friends':'Amigos','nav.premiumFree':'Todo gratis','nav.shop':'Tienda de temas','sidebar.search':'Buscar o iniciar una conversaciÃ³n','sidebar.dmTitle':'MENSAJES DIRECTOS','sidebar.channels':'CANALES',
      'status.online':'En lÃ­nea','status.idle':'Ausente','status.dnd':'No molestar','status.offline':'Desconectado','top.search':'Buscar',
      'chat.placeholder':'Enviar mensaje a #{channel}','chat.hint':'Consejo: usa el botÃ³n + para subir archivos de hasta 500 MB. Todo gratis, sin Nitro.','chat.welcome':'Â¡Bienvenido a #{channel}!','chat.welcomeSub':'Este es el comienzo del canal #{channel}.',
      'explore.title':'Explorar servidores','explore.subtitle':'Encuentra comunidades increÃ­bles. Sin muros de pago ni lÃ­mites artificiales.','explore.search':'Explorar comunidades','explore.searchBtn':'Buscar','explore.all':'Todos','explore.games':'Juegos','explore.music':'MÃºsica','explore.study':'Estudio','explore.tech':'TecnologÃ­a','explore.art':'Arte',
      'find.eyebrow':'COMUNIDAD','find.title':'Buscar amigos','find.subtitle':'Un mural comunitario para conocer personas con intereses en comÃºn. Cada cuenta puede tener una publicaciÃ³n activa a la vez.','find.create':'+ Crear mi publicaciÃ³n','find.filter':'Filtrar por interÃ©s, juego o nombre...','find.anyLang':'Cualquier idioma','find.anyGame':'Cualquier juego','find.yourPost':'Tu publicaciÃ³n','find.yourPostDesc':'MantÃ©n solo una publicaciÃ³n activa. Puedes borrarla y crear otra cuando quieras.','find.safety':'Seguridad y privacidad','find.s1':'Denuncia y bloquea con un clic.','find.s2':'La edad es opcional y nunca es pÃºblica por defecto.','find.s3':'Filtros antispam y moderaciÃ³n activa.','find.s4':'TÃº controlas quiÃ©n puede agregarte.','find.reco':'Recomendaciones para ti','find.noPost':'AÃºn no tienes una publicaciÃ³n activa.','find.delete':'Borrar','find.visit':'Ver perfil','find.add':'AÃ±adir','find.report':'Denunciar',
      'notif.title':'Notificaciones','notif.subtitle':'Menciones, respuestas, eventos y actividad importante, todo en un solo lugar.','notif.all':'Todas','notif.mentions':'Menciones','notif.friends':'Amigos','notif.servers':'Servidores',
      'act.title':'Actividades','act.subtitle':'Mira, juega, escucha mÃºsica y participa en eventos con amigos â€” dentro de TucanCord.','act.music':'Sala de mÃºsica','act.musicDesc':'Escucha YouTube y playlists en grupo, con cola y votaciÃ³n.','act.watch':'Ver juntos','act.watchDesc':'Mira videos compatibles sincronizados con tu grupo.','act.games':'Minijuegos','act.gamesDesc':'Juega minijuegos rÃ¡pidos directamente en la llamada.','act.events':'Eventos','act.eventsDesc':'Programa reuniones, fiestas, partidas y transmisiones.','act.open':'Abrir','act.activeNow':'Actividad de amigos en tiempo real',
      'free.title':'Todo. Gratis. Para todos.','free.subtitle':'En TucanCord no existe Nitro, Premium, VIP ni suscripciones. Todo lo que otras apps bloquean tras un pago ya es tuyo â€” gratis, para siempre.',
      'shop.title':'Tienda de temas de la comunidad','shop.subtitle':'Publica, comparte e instala temas creados por la comunidad. Todo gratis.',
      'music.eyebrow':'MÃšSICA NATIVA','music.title':'TucanCord Music','music.searchPh':'Buscar en YouTube o pegar un enlace...','music.play':'Reproducir','music.nothing':'Nada en reproducciÃ³n','music.nothingSub':'Busca un video de YouTube o pega un enlace para empezar.','music.queue':'Cola','music.playlists':'Listas','music.savePlaylist':'Guardar lista','music.foot':'IntegraciÃ³n nativa inspirada en Jockie Music. ReproducciÃ³n mediante fuentes compatibles/autorizadas â€” sin eludir DRM.',
      'call.note':'Llamadas globales con enrutamiento inteligente â€” funciona entre paÃ­ses, sin restricciones geogrÃ¡ficas.',
      'settings.search':'Buscar ajuste','settings.group.user':'AJUSTES DE USUARIO','settings.group.privacy':'PRIVACIDAD Y SEGURIDAD','settings.group.app':'APLICACIÃ“N','settings.group.server':'SERVIDOR (ADMIN)','settings.group.help':'AYUDA',
      'settings.account':'Mi cuenta','settings.profile':'Mi perfil','settings.personalization':'PersonalizaciÃ³n','settings.appearance':'Temas y apariencia','settings.notifications':'Notificaciones','settings.sounds':'Sonidos','settings.accessibility':'Accesibilidad','settings.language':'Idioma','settings.privacy':'Privacidad','settings.security':'Seguridad','settings.connections':'Conexiones','settings.friends':'Amigos','settings.voice':'Voz y video','settings.chat':'Mensajes y archivos','settings.keybinds':'Atajos','settings.advanced':'Herramientas avanzadas','settings.srvOverview':'Vista general','settings.srvRoles':'Roles y automatizaciÃ³n','settings.srvModeration':'ModeraciÃ³n y seguridad','settings.srvLogs':'Registro de auditorÃ­a','settings.srvWelcome':'Bienvenida y verificaciÃ³n','settings.srvAutomations':'Automatizaciones','settings.srvCommunity':'Comunidad (tickets, sugerencias, eventos)','settings.whatsnew':'Novedades de TucanCord','settings.about':'Acerca de TucanCord','settings.logout':'Cerrar sesiÃ³n',
      'common.save':'Guardar','common.cancel':'Cancelar','common.edit':'Editar','common.delete':'Eliminar','common.create':'Crear','common.close':'Cerrar','common.search':'Buscar','common.enabled':'Activado','common.disabled':'Desactivado','msg.translate':'Traducir','msg.reply':'Responder','msg.pin':'Fijar','msg.copy':'Copiar texto'
    },
    'fr': { ...EN,
      'login.tagline':"Tout ce que vous aimez dans les apps communautaires â€” avec plus de libertÃ©, plus de personnalisation et zÃ©ro paywall.",
      'login.point1':'Toutes les fonctionnalitÃ©s premium, gratuites pour tous.','login.point2':'Personnalisation totale : thÃ¨mes, couleurs, profils et sons.','login.point3':'ModÃ©ration, musique, automatisations et communautÃ© intÃ©grÃ©es.',
      'login.mini1':'ThÃ¨mes libres','login.mini2':'Musique native','login.mini3':'ModÃ©ration pro','login.mini4':'Envois 500 Mo',
      'login.welcome':'Bon retour !','login.welcomeSub':'Nous sommes ravis de vous revoir !','login.email':'E-MAIL OU NUMÃ‰RO DE TÃ‰LÃ‰PHONE','login.password':'MOT DE PASSE','login.forgot':'Mot de passe oubliÃ© ?','login.enter':'Se connecter','login.needAccount':"Besoin d'un compte ?",'login.register':"S'inscrire",'login.langNote':"L'interface entiÃ¨re change instantanÃ©ment. Vous pourrez changer la langue plus tard dans ParamÃ¨tres.",
      'guide.eyebrow':'PREMIERS PAS','guide.title':'Bienvenue sur TucanCord !','guide.subtitle':'DÃ©couvrez ce qui rend TucanCord diffÃ©rent. Cliquez sur un Ã©lÃ©ment pour y accÃ©der directement aprÃ¨s connexion.','guide.footer':'Vous pourrez revoir ce guide dans <strong>ParamÃ¨tres &gt; Aide &gt; NouveautÃ©s de TucanCord</strong>. Rien nâ€™est obligatoire.','guide.go':'Aller â†’',
      'nav.friends':'Amis','nav.premiumFree':'Tout gratuit','nav.shop':'Boutique de thÃ¨mes','sidebar.search':'Rechercher ou dÃ©marrer une conversation','sidebar.dmTitle':'MESSAGES PRIVÃ‰S','sidebar.channels':'SALONS',
      'status.online':'En ligne','status.idle':'Inactif','status.dnd':'Ne pas dÃ©ranger','status.offline':'Hors ligne','top.search':'Rechercher',
      'chat.placeholder':'Envoyer un message dans #{channel}','chat.hint':"Astuce : utilisez le bouton + pour envoyer des fichiers jusqu'Ã  500 Mo. Tout est gratuit, sans Nitro.",'chat.welcome':'Bienvenue sur #{channel} !','chat.welcomeSub':'Ceci est le dÃ©but du salon #{channel}.',
      'explore.title':'Explorer les serveurs','explore.subtitle':'Trouvez des communautÃ©s incroyables. Sans paywall, sans limites artificielles.','explore.search':'Explorer les communautÃ©s','explore.searchBtn':'Rechercher','explore.all':'Tous','explore.games':'Jeux','explore.music':'Musique','explore.study':'Ã‰tudes','explore.tech':'Tech','explore.art':'Art',
      'find.eyebrow':'COMMUNAUTÃ‰','find.title':'Trouver des amis','find.subtitle':"Un tableau communautaire pour rencontrer des personnes partageant vos intÃ©rÃªts. Chaque compte peut garder une publication active Ã  la fois.",'find.create':'+ CrÃ©er ma publication','find.filter':'Filtrer par intÃ©rÃªt, jeu ou nom...','find.anyLang':'Toute langue','find.anyGame':'Tout jeu','find.yourPost':'Votre publication','find.yourPostDesc':'Gardez une seule publication active. Vous pouvez la supprimer et en crÃ©er une autre Ã  tout moment.','find.safety':'SÃ©curitÃ© et confidentialitÃ©','find.s1':'Signalez et bloquez en un clic.','find.s2':"L'Ã¢ge est facultatif et jamais public par dÃ©faut.",'find.s3':'Filtres anti-spam et modÃ©ration active.','find.s4':'Vous contrÃ´lez qui peut vous ajouter.','find.reco':'Recommandations pour vous','find.noPost':"Vous n'avez pas encore de publication active.",'find.delete':'Supprimer','find.visit':'Voir le profil','find.add':'Ajouter','find.report':'Signaler',
      'notif.title':'Notifications','notif.subtitle':'Mentions, rÃ©ponses, Ã©vÃ©nements et activitÃ©s importantes â€” tout au mÃªme endroit.','notif.all':'Toutes','notif.mentions':'Mentions','notif.friends':'Amis','notif.servers':'Serveurs',
      'act.title':'ActivitÃ©s','act.subtitle':'Regardez, jouez, Ã©coutez de la musique et participez Ã  des Ã©vÃ©nements avec vos amis â€” directement dans TucanCord.','act.music':'Salle de musique','act.musicDesc':'Ã‰coutez YouTube et des playlists en groupe, avec file et votes.','act.watch':'Regarder ensemble','act.watchDesc':'Regardez des vidÃ©os compatibles en synchronisation avec votre groupe.','act.games':'Mini-jeux','act.gamesDesc':"Jouez Ã  des mini-jeux rapides directement dans l'appel.",'act.events':'Ã‰vÃ©nements','act.eventsDesc':'Planifiez des rencontres, fÃªtes, parties et streams.','act.open':'Ouvrir','act.activeNow':'ActivitÃ© des amis en temps rÃ©el',
      'free.title':'Tout. Gratuit. Pour tous.','free.subtitle':"TucanCord n'a ni Nitro, ni Premium, ni VIP, ni abonnement. Tout ce que les autres apps bloquent derriÃ¨re un paiement est dÃ©jÃ  Ã  vous â€” gratuitement, pour toujours.",
      'shop.title':'Boutique de thÃ¨mes communautaires','shop.subtitle':'Publiez, partagez et installez des thÃ¨mes crÃ©Ã©s par la communautÃ©. Tout est gratuit.',
      'music.eyebrow':'MUSIQUE NATIVE','music.title':'TucanCord Music','music.searchPh':'Rechercher sur YouTube ou coller un lien...','music.play':'Lire','music.nothing':'Rien en lecture','music.nothingSub':'Recherchez une vidÃ©o YouTube ou collez un lien pour commencer.','music.queue':"File d'attente",'music.playlists':'Playlists','music.savePlaylist':'Enregistrer la playlist','music.foot':"IntÃ©gration native inspirÃ©e de Jockie Music. Lecture via des sources compatibles/autorisÃ©es â€” sans contournement de DRM.",
      'call.note':'Appels mondiaux avec routage intelligent â€” fonctionne entre pays, sans restrictions gÃ©ographiques.',
      'settings.search':'Rechercher un paramÃ¨tre','settings.group.user':'PARAMÃˆTRES UTILISATEUR','settings.group.privacy':'CONFIDENTIALITÃ‰ ET SÃ‰CURITÃ‰','settings.group.app':'APPLICATION','settings.group.server':'SERVEUR (ADMIN)','settings.group.help':'AIDE',
      'settings.account':'Mon compte','settings.profile':'Mon profil','settings.personalization':'Personnalisation','settings.appearance':'ThÃ¨mes et apparence','settings.notifications':'Notifications','settings.sounds':'Sons','settings.accessibility':'AccessibilitÃ©','settings.language':'Langue','settings.privacy':'ConfidentialitÃ©','settings.security':'SÃ©curitÃ©','settings.connections':'Connexions','settings.friends':'Amis','settings.voice':'Voix et vidÃ©o','settings.chat':'Messages et fichiers','settings.keybinds':'Raccourcis','settings.advanced':'Outils avancÃ©s','settings.srvOverview':'Vue dâ€™ensemble','settings.srvRoles':'RÃ´les et automatisation','settings.srvModeration':'ModÃ©ration et sÃ©curitÃ©','settings.srvLogs':"Journal d'audit",'settings.srvWelcome':'Accueil et vÃ©rification','settings.srvAutomations':'Automatisations','settings.srvCommunity':'CommunautÃ© (tickets, suggestions, Ã©vÃ©nements)','settings.whatsnew':'NouveautÃ©s de TucanCord','settings.about':'Ã€ propos de TucanCord','settings.logout':'Se dÃ©connecter',
      'common.save':'Enregistrer','common.cancel':'Annuler','common.edit':'Modifier','common.delete':'Supprimer','common.create':'CrÃ©er','common.close':'Fermer','common.search':'Rechercher','common.enabled':'ActivÃ©','common.disabled':'DÃ©sactivÃ©','msg.translate':'Traduire','msg.reply':'RÃ©pondre','msg.pin':'Ã‰pingler','msg.copy':'Copier le texte'
    }
  };

  // More languages (compact but real translations for all UI keys)
  Object.assign(I18N, {
    'de': { ...EN,
      'login.tagline':'Alles, was du an Community-Apps liebst â€” mit mehr Freiheit, mehr Anpassung und ohne Paywall.','login.point1':'Alle Premium-Funktionen, kostenlos fÃ¼r alle.','login.point2':'Volle Anpassung: Themes, Farben, Profile und Sounds.','login.point3':'Integrierte Moderation, Musik, Automationen und Community-Tools.',
      'login.mini1':'Freie Themes','login.mini2':'Native Musik','login.mini3':'Pro-Moderation','login.mini4':'500 MB Uploads','login.welcome':'Willkommen zurÃ¼ck!','login.welcomeSub':'Wir freuen uns sehr, dich wiederzusehen!','login.email':'E-MAIL ODER TELEFONNUMMER','login.password':'PASSWORT','login.forgot':'Passwort vergessen?','login.enter':'Anmelden','login.needAccount':'Brauchst du ein Konto?','login.register':'Registrieren','login.langNote':'Die gesamte OberflÃ¤che Ã¤ndert sich sofort. Du kannst die Sprache spÃ¤ter in den Einstellungen Ã¤ndern.',
      'guide.eyebrow':'ERSTE SCHRITTE','guide.title':'Willkommen bei TucanCord!','guide.subtitle':'Entdecke, was TucanCord anders macht. Klicke auf einen Punkt, um nach dem Login direkt dorthin zu springen.','guide.footer':'Du kannst diesen Guide spÃ¤ter unter <strong>Einstellungen &gt; Hilfe &gt; Neuigkeiten in TucanCord</strong> erneut ansehen. Nichts ist Pflicht.','guide.go':'Ã–ffnen â†’',
      'nav.friends':'Freunde','nav.premiumFree':'Alles gratis','nav.shop':'Theme-Shop','sidebar.search':'GesprÃ¤ch suchen oder starten','sidebar.dmTitle':'DIREKTNACHRICHTEN','sidebar.channels':'KANÃ„LE','status.online':'Online','status.idle':'Abwesend','status.dnd':'Bitte nicht stÃ¶ren','status.offline':'Offline','top.search':'Suchen',
      'chat.placeholder':'Nachricht an #{channel}','chat.hint':'Tipp: Mit + kannst du Dateien bis 500 MB hochladen. Alles kostenlos, kein Nitro.','chat.welcome':'Willkommen in #{channel}!','chat.welcomeSub':'Dies ist der Anfang des Kanals #{channel}.',
      'explore.title':'Server entdecken','explore.subtitle':'Finde groÃŸartige Communities. Keine Paywalls, keine kÃ¼nstlichen Limits.','explore.search':'Communities entdecken','explore.searchBtn':'Suchen','explore.all':'Alle','explore.games':'Spiele','explore.music':'Musik','explore.study':'Lernen','explore.tech':'Technik','explore.art':'Kunst',
      'find.eyebrow':'COMMUNITY','find.title':'Freunde finden','find.subtitle':'Ein Community-Board, um Menschen mit gemeinsamen Interessen zu treffen. Jeder Account kann einen aktiven Beitrag haben.','find.create':'+ Meinen Beitrag erstellen','find.filter':'Nach Interesse, Spiel oder Name filtern...','find.anyLang':'Jede Sprache','find.anyGame':'Jedes Spiel','find.yourPost':'Dein Beitrag','find.yourPostDesc':'Behalte nur einen aktiven Beitrag. Du kannst ihn jederzeit lÃ¶schen und neu erstellen.','find.safety':'Sicherheit & Datenschutz','find.s1':'Melden und blockieren mit einem Klick.','find.s2':'Das Alter ist optional und standardmÃ¤ÃŸig nie Ã¶ffentlich.','find.s3':'Anti-Spam-Filter und aktive Moderation.','find.s4':'Du bestimmst, wer dich hinzufÃ¼gen kann.','find.reco':'Empfehlungen fÃ¼r dich','find.noPost':'Du hast noch keinen aktiven Beitrag.','find.delete':'LÃ¶schen','find.visit':'Profil ansehen','find.add':'HinzufÃ¼gen','find.report':'Melden',
      'notif.title':'Benachrichtigungen','notif.subtitle':'ErwÃ¤hnungen, Antworten, Events und wichtige AktivitÃ¤ten â€” alles an einem Ort.','notif.all':'Alle','notif.mentions':'ErwÃ¤hnungen','notif.friends':'Freunde','notif.servers':'Server',
      'act.title':'AktivitÃ¤ten','act.subtitle':'Schau, spiel, hÃ¶r Musik und nimm an Events mit Freunden teil â€” direkt in TucanCord.','act.music':'Musikraum','act.musicDesc':'HÃ¶rt YouTube und Playlists gemeinsam, mit Warteschlange und Abstimmung.','act.watch':'Zusammen ansehen','act.watchDesc':'Seht kompatible Videos synchron mit eurer Gruppe.','act.games':'Minispiele','act.gamesDesc':'Spiele schnelle Minispiele direkt im Call.','act.events':'Events','act.eventsDesc':'Plane Treffen, Partys, Matches und Streams.','act.open':'Ã–ffnen','act.activeNow':'FreundesaktivitÃ¤t in Echtzeit',
      'free.title':'Alles. Kostenlos. FÃ¼r alle.','free.subtitle':'Bei TucanCord gibt es kein Nitro, kein Premium, kein VIP und kein Abo. Alles, was andere Apps hinter einer Paywall verstecken, gehÃ¶rt dir â€” kostenlos, fÃ¼r immer.',
      'shop.title':'Community-Theme-Shop','shop.subtitle':'VerÃ¶ffentliche, teile und installiere Themes aus der Community. Alles kostenlos.',
      'music.eyebrow':'NATIVE MUSIK','music.title':'TucanCord Music','music.searchPh':'YouTube suchen oder Link einfÃ¼gen...','music.play':'Abspielen','music.nothing':'Nichts wird abgespielt','music.nothingSub':'Suche ein YouTube-Video oder fÃ¼ge einen Link ein.','music.queue':'Warteschlange','music.playlists':'Playlists','music.savePlaylist':'Playlist speichern','music.foot':'Native Integration inspiriert von Jockie Music. Wiedergabe Ã¼ber kompatible/autorisierte Quellen â€” kein DRM-Umgehen.',
      'call.note':'Globale Anrufe mit intelligentem Routing â€” funktioniert lÃ¤nderÃ¼bergreifend, ohne Geo-EinschrÃ¤nkungen.',
      'settings.search':'Einstellung suchen','settings.group.user':'BENUTZEREINSTELLUNGEN','settings.group.privacy':'DATENSCHUTZ & SICHERHEIT','settings.group.app':'APP','settings.group.server':'SERVER (ADMIN)','settings.group.help':'HILFE',
      'settings.account':'Mein Konto','settings.profile':'Mein Profil','settings.personalization':'Personalisierung','settings.appearance':'Design & Aussehen','settings.notifications':'Benachrichtigungen','settings.sounds':'Sounds','settings.accessibility':'Barrierefreiheit','settings.language':'Sprache','settings.privacy':'Datenschutz','settings.security':'Sicherheit','settings.connections':'VerknÃ¼pfungen','settings.friends':'Freunde','settings.voice':'Sprache & Video','settings.chat':'Nachrichten & Dateien','settings.keybinds':'TastenkÃ¼rzel','settings.advanced':'Erweiterte Tools','settings.srvOverview':'Ãœbersicht','settings.srvRoles':'Rollen & Automatisierung','settings.srvModeration':'Moderation & Sicherheit','settings.srvLogs':'Audit-Log','settings.srvWelcome':'Willkommen & Verifizierung','settings.srvAutomations':'Automationen','settings.srvCommunity':'Community (Tickets, VorschlÃ¤ge, Events)','settings.whatsnew':'Neu in TucanCord','settings.about':'Ãœber TucanCord','settings.logout':'Abmelden',
      'common.save':'Speichern','common.cancel':'Abbrechen','common.edit':'Bearbeiten','common.delete':'LÃ¶schen','common.create':'Erstellen','common.close':'SchlieÃŸen','common.search':'Suchen','common.enabled':'Aktiviert','common.disabled':'Deaktiviert','msg.translate':'Ãœbersetzen','msg.reply':'Antworten','msg.pin':'Anpinnen','msg.copy':'Text kopieren'
    },
    'it': { ...EN,
      'login.tagline':'Tutto ciÃ² che ami delle app community â€” con piÃ¹ libertÃ , piÃ¹ personalizzazione e zero paywall.','login.welcome':'Bentornato!','login.welcomeSub':'Siamo felicissimi di rivederti!','login.email':'E-MAIL O NUMERO DI TELEFONO','login.password':'PASSWORD','login.forgot':'Hai dimenticato la password?','login.enter':'Accedi','login.needAccount':'Ti serve un account?','login.register':'Registrati','login.langNote':"L'intera interfaccia cambia all'istante. Puoi cambiare lingua dopo in Impostazioni.",
      'guide.eyebrow':'PRIMI PASSI','guide.title':'Benvenuto su TucanCord!','guide.subtitle':'Scopri cosa rende TucanCord diverso. Clicca su un elemento per andarci direttamente dopo l\'accesso.','guide.footer':'Puoi rivedere questa guida in <strong>Impostazioni &gt; Aiuto &gt; NovitÃ  di TucanCord</strong>. Niente Ã¨ obbligatorio.','guide.go':'Vai â†’',
      'nav.friends':'Amici','nav.premiumFree':'Tutto gratis','nav.shop':'Negozio temi','sidebar.search':'Cerca o inizia una conversazione','sidebar.dmTitle':'MESSAGGI DIRETTI','status.online':'Online','status.idle':'Assente','status.dnd':'Non disturbare','status.offline':'Offline','top.search':'Cerca',
      'chat.placeholder':'Scrivi in #{channel}','chat.hint':'Suggerimento: usa il pulsante + per caricare file fino a 500 MB. Tutto gratis, niente Nitro.',
      'explore.title':'Esplora server','explore.subtitle':'Trova community fantastiche. Nessun paywall, nessun limite artificiale.','explore.search':'Esplora community','explore.searchBtn':'Cerca','explore.all':'Tutti','explore.games':'Giochi','explore.music':'Musica','explore.study':'Studio','explore.tech':'Tecnologia','explore.art':'Arte',
      'find.eyebrow':'COMUNITÃ€','find.title':'Trova amici','find.subtitle':'Una bacheca per conoscere persone con interessi in comune. Ogni account puÃ² avere un solo post attivo.','find.create':'+ Crea il mio post','find.filter':'Filtra per interesse, gioco o nome...','find.anyLang':'Qualsiasi lingua','find.anyGame':'Qualsiasi gioco','find.yourPost':'Il tuo post','find.yourPostDesc':'Mantieni un solo post attivo. Puoi eliminarlo e crearne un altro quando vuoi.','find.safety':'Sicurezza e privacy','find.s1':'Segnala e blocca con un clic.','find.s2':"L'etÃ  Ã¨ facoltativa e mai pubblica per impostazione predefinita.",'find.s3':'Filtri anti-spam e moderazione attiva.','find.s4':'Controlli tu chi puÃ² aggiungerti.','find.reco':'Consigliati per te','find.noPost':'Non hai ancora un post attivo.','find.delete':'Elimina','find.visit':'Vedi profilo','find.add':'Aggiungi','find.report':'Segnala',
      'notif.title':'Notifiche','notif.subtitle':'Menzioni, risposte, eventi e attivitÃ  importanti â€” tutto in un unico posto.','notif.all':'Tutte','notif.mentions':'Menzioni','notif.friends':'Amici','notif.servers':'Server',
      'act.title':'AttivitÃ ','act.subtitle':'Guarda, gioca, ascolta musica e partecipa a eventi con gli amici â€” direttamente in TucanCord.','act.open':'Apri','act.activeNow':'AttivitÃ  degli amici in tempo reale',
      'free.title':'Tutto. Gratis. Per tutti.','free.subtitle':'Su TucanCord non esistono Nitro, Premium, VIP o abbonamenti. Tutto ciÃ² che altre app bloccano a pagamento Ã¨ giÃ  tuo â€” gratis, per sempre.',
      'music.title':'TucanCord Music','music.searchPh':'Cerca su YouTube o incolla un link...','music.play':'Riproduci','music.nothing':'Niente in riproduzione','music.nothingSub':'Cerca un video di YouTube o incolla un link per iniziare.','music.queue':'Coda','music.playlists':'Playlist',
      'settings.search':'Cerca impostazione','settings.group.user':'IMPOSTAZIONI UTENTE','settings.group.privacy':'PRIVACY E SICUREZZA','settings.group.app':'APP','settings.group.server':'SERVER (ADMIN)','settings.group.help':'AIUTO',
      'settings.account':'Il mio account','settings.profile':'Il mio profilo','settings.personalization':'Personalizzazione','settings.appearance':'Temi e aspetto','settings.notifications':'Notifiche','settings.sounds':'Suoni','settings.accessibility':'AccessibilitÃ ','settings.language':'Lingua','settings.privacy':'Privacy','settings.security':'Sicurezza','settings.connections':'Connessioni','settings.friends':'Amici','settings.voice':'Voce e video','settings.chat':'Messaggi e file','settings.keybinds':'Scorciatoie','settings.advanced':'Strumenti avanzati','settings.srvOverview':'Panoramica','settings.srvRoles':'Ruoli e automazione','settings.srvModeration':'Moderazione e sicurezza','settings.srvLogs':'Registro audit','settings.srvWelcome':'Benvenuto e verifica','settings.srvAutomations':'Automazioni','settings.srvCommunity':'ComunitÃ  (ticket, suggerimenti, eventi)','settings.whatsnew':'NovitÃ  di TucanCord','settings.about':'Informazioni su TucanCord','settings.logout':'Disconnetti',
      'common.save':'Salva','common.cancel':'Annulla','common.edit':'Modifica','common.delete':'Elimina','common.create':'Crea','common.close':'Chiudi','msg.translate':'Traduci','msg.reply':'Rispondi','msg.pin':'Fissa','msg.copy':'Copia testo'
    },
    'ru': { ...EN,
      'login.tagline':'Ð’ÑÑ‘, Ñ‡Ñ‚Ð¾ Ð²Ñ‹ Ð»ÑŽÐ±Ð¸Ñ‚Ðµ Ð² Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸ÑÑ… Ð´Ð»Ñ ÑÐ¾Ð¾Ð±Ñ‰ÐµÑÑ‚Ð² â€” Ð±Ð¾Ð»ÑŒÑˆÐµ ÑÐ²Ð¾Ð±Ð¾Ð´Ñ‹, Ð±Ð¾Ð»ÑŒÑˆÐµ Ð½Ð°ÑÑ‚Ñ€Ð¾ÐµÐº Ð¸ Ð½Ð¸ÐºÐ°ÐºÐ¸Ñ… Ð¿Ð»Ð°Ñ‚Ð½Ñ‹Ñ… ÑÑ‚ÐµÐ½.','login.welcome':'Ð¡ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‰ÐµÐ½Ð¸ÐµÐ¼!','login.welcomeSub':'ÐœÑ‹ Ñ‚Ð°Ðº Ñ€Ð°Ð´Ñ‹ Ð²Ð¸Ð´ÐµÑ‚ÑŒ Ð²Ð°Ñ ÑÐ½Ð¾Ð²Ð°!','login.email':'Ð­Ð›. ÐŸÐžÐ§Ð¢Ð Ð˜Ð›Ð˜ Ð¢Ð•Ð›Ð•Ð¤ÐžÐ','login.password':'ÐŸÐÐ ÐžÐ›Ð¬','login.forgot':'Ð—Ð°Ð±Ñ‹Ð»Ð¸ Ð¿Ð°Ñ€Ð¾Ð»ÑŒ?','login.enter':'Ð’Ð¾Ð¹Ñ‚Ð¸','login.needAccount':'ÐÑƒÐ¶Ð½Ð° ÑƒÑ‡Ñ‘Ñ‚Ð½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑŒ?','login.register':'Ð—Ð°Ñ€ÐµÐ³Ð¸ÑÑ‚Ñ€Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒÑÑ','login.langNote':'Ð’ÐµÑÑŒ Ð¸Ð½Ñ‚ÐµÑ€Ñ„ÐµÐ¹Ñ Ð¼ÐµÐ½ÑÐµÑ‚ÑÑ Ð¼Ð³Ð½Ð¾Ð²ÐµÐ½Ð½Ð¾. Ð¯Ð·Ñ‹Ðº Ð¼Ð¾Ð¶Ð½Ð¾ Ð¸Ð·Ð¼ÐµÐ½Ð¸Ñ‚ÑŒ Ð¿Ð¾Ð·Ð¶Ðµ Ð² Ð½Ð°ÑÑ‚Ñ€Ð¾Ð¹ÐºÐ°Ñ….',
      'guide.eyebrow':'ÐŸÐ•Ð Ð’Ð«Ð• Ð¨ÐÐ“Ð˜','guide.title':'Ð”Ð¾Ð±Ñ€Ð¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°Ñ‚ÑŒ Ð² TucanCord!','guide.subtitle':'Ð£Ð·Ð½Ð°Ð¹Ñ‚Ðµ, Ñ‡ÐµÐ¼ TucanCord Ð¾Ñ‚Ð»Ð¸Ñ‡Ð°ÐµÑ‚ÑÑ Ð¾Ñ‚ Ð´Ñ€ÑƒÐ³Ð¸Ñ…. ÐÐ°Ð¶Ð¼Ð¸Ñ‚Ðµ Ð½Ð° Ð¿ÑƒÐ½ÐºÑ‚, Ñ‡Ñ‚Ð¾Ð±Ñ‹ Ð¿ÐµÑ€ÐµÐ¹Ñ‚Ð¸ Ðº Ð½ÐµÐ¼Ñƒ Ð¿Ð¾ÑÐ»Ðµ Ð²Ñ…Ð¾Ð´Ð°.','guide.footer':'Ð’Ñ‹ Ð¼Ð¾Ð¶ÐµÑ‚Ðµ ÑÐ½Ð¾Ð²Ð° Ð¾Ñ‚ÐºÑ€Ñ‹Ñ‚ÑŒ ÑÑ‚Ð¾Ñ‚ Ð³Ð¸Ð´ Ð² <strong>ÐÐ°ÑÑ‚Ñ€Ð¾Ð¹ÐºÐ¸ &gt; ÐŸÐ¾Ð¼Ð¾Ñ‰ÑŒ &gt; Ð§Ñ‚Ð¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾ Ð² TucanCord</strong>. ÐÐ¸Ñ‡ÐµÐ³Ð¾ Ð¾Ð±ÑÐ·Ð°Ñ‚ÐµÐ»ÑŒÐ½Ð¾Ð³Ð¾.','guide.go':'ÐŸÐµÑ€ÐµÐ¹Ñ‚Ð¸ â†’',
      'nav.friends':'Ð”Ñ€ÑƒÐ·ÑŒÑ','nav.premiumFree':'Ð’ÑÑ‘ Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾','nav.shop':'ÐœÐ°Ð³Ð°Ð·Ð¸Ð½ Ñ‚ÐµÐ¼','sidebar.search':'ÐÐ°Ð¹Ñ‚Ð¸ Ð¸Ð»Ð¸ Ð½Ð°Ñ‡Ð°Ñ‚ÑŒ Ð±ÐµÑÐµÐ´Ñƒ','sidebar.dmTitle':'Ð›Ð˜Ð§ÐÐ«Ð• Ð¡ÐžÐžÐ‘Ð©Ð•ÐÐ˜Ð¯','status.online':'Ð’ ÑÐµÑ‚Ð¸','status.idle':'ÐÐµÐ°ÐºÑ‚Ð¸Ð²ÐµÐ½','status.dnd':'ÐÐµ Ð±ÐµÑÐ¿Ð¾ÐºÐ¾Ð¸Ñ‚ÑŒ','status.offline':'ÐÐµ Ð² ÑÐµÑ‚Ð¸','top.search':'ÐŸÐ¾Ð¸ÑÐº',
      'chat.placeholder':'ÐÐ°Ð¿Ð¸ÑÐ°Ñ‚ÑŒ Ð² #{channel}','chat.hint':'Ð¡Ð¾Ð²ÐµÑ‚: Ð¸ÑÐ¿Ð¾Ð»ÑŒÐ·ÑƒÐ¹Ñ‚Ðµ ÐºÐ½Ð¾Ð¿ÐºÑƒ +, Ñ‡Ñ‚Ð¾Ð±Ñ‹ Ð¾Ñ‚Ð¿Ñ€Ð°Ð²Ð»ÑÑ‚ÑŒ Ñ„Ð°Ð¹Ð»Ñ‹ Ð´Ð¾ 500 ÐœÐ‘. Ð’ÑÑ‘ Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾, Ð±ÐµÐ· Nitro.','chat.welcome':'Ð”Ð¾Ð±Ñ€Ð¾ Ð¿Ð¾Ð¶Ð°Ð»Ð¾Ð²Ð°Ñ‚ÑŒ Ð² #{channel}!','chat.welcomeSub':'Ð­Ñ‚Ð¾ Ð½Ð°Ñ‡Ð°Ð»Ð¾ ÐºÐ°Ð½Ð°Ð»Ð° #{channel}.',
      'explore.title':'Ð˜ÑÑÐ»ÐµÐ´Ð¾Ð²Ð°Ñ‚ÑŒ ÑÐµÑ€Ð²ÐµÑ€Ñ‹','explore.subtitle':'ÐÐ°Ñ…Ð¾Ð´Ð¸Ñ‚Ðµ ÑƒÐ´Ð¸Ð²Ð¸Ñ‚ÐµÐ»ÑŒÐ½Ñ‹Ðµ ÑÐ¾Ð¾Ð±Ñ‰ÐµÑÑ‚Ð²Ð°. Ð‘ÐµÐ· Ð¿Ð»Ð°Ñ‚Ð½Ñ‹Ñ… ÑÑ‚ÐµÐ½ Ð¸ Ð¸ÑÐºÑƒÑÑÑ‚Ð²ÐµÐ½Ð½Ñ‹Ñ… Ð¾Ð³Ñ€Ð°Ð½Ð¸Ñ‡ÐµÐ½Ð¸Ð¹.','explore.search':'ÐŸÐ¾Ð¸ÑÐº ÑÐ¾Ð¾Ð±Ñ‰ÐµÑÑ‚Ð²','explore.searchBtn':'Ð˜ÑÐºÐ°Ñ‚ÑŒ','explore.all':'Ð’ÑÐµ','explore.games':'Ð˜Ð³Ñ€Ñ‹','explore.music':'ÐœÑƒÐ·Ñ‹ÐºÐ°','explore.study':'Ð£Ñ‡Ñ‘Ð±Ð°','explore.tech':'Ð¢ÐµÑ…Ð½Ð¾Ð»Ð¾Ð³Ð¸Ð¸','explore.art':'Ð˜ÑÐºÑƒÑÑÑ‚Ð²Ð¾',
      'find.eyebrow':'Ð¡ÐžÐžÐ‘Ð©Ð•Ð¡Ð¢Ð’Ðž','find.title':'ÐÐ°Ð¹Ñ‚Ð¸ Ð´Ñ€ÑƒÐ·ÐµÐ¹','find.subtitle':'Ð”Ð¾ÑÐºÐ° ÑÐ¾Ð¾Ð±Ñ‰ÐµÑÑ‚Ð²Ð° Ð´Ð»Ñ Ð·Ð½Ð°ÐºÐ¾Ð¼ÑÑ‚Ð² Ñ Ð»ÑŽÐ´ÑŒÐ¼Ð¸ Ð¿Ð¾ Ð¸Ð½Ñ‚ÐµÑ€ÐµÑÐ°Ð¼. Ð£ ÐºÐ°Ð¶Ð´Ð¾Ð³Ð¾ Ð°ÐºÐºÐ°ÑƒÐ½Ñ‚Ð° Ð¼Ð¾Ð¶ÐµÑ‚ Ð±Ñ‹Ñ‚ÑŒ Ð¾Ð´Ð½Ð° Ð°ÐºÑ‚Ð¸Ð²Ð½Ð°Ñ Ð¿ÑƒÐ±Ð»Ð¸ÐºÐ°Ñ†Ð¸Ñ.','find.create':'+ Ð¡Ð¾Ð·Ð´Ð°Ñ‚ÑŒ Ð¿ÑƒÐ±Ð»Ð¸ÐºÐ°Ñ†Ð¸ÑŽ','find.filter':'Ð¤Ð¸Ð»ÑŒÑ‚Ñ€ Ð¿Ð¾ Ð¸Ð½Ñ‚ÐµÑ€ÐµÑÑƒ, Ð¸Ð³Ñ€Ðµ Ð¸Ð»Ð¸ Ð¸Ð¼ÐµÐ½Ð¸...','find.anyLang':'Ð›ÑŽÐ±Ð¾Ð¹ ÑÐ·Ñ‹Ðº','find.anyGame':'Ð›ÑŽÐ±Ð°Ñ Ð¸Ð³Ñ€Ð°','find.yourPost':'Ð’Ð°ÑˆÐ° Ð¿ÑƒÐ±Ð»Ð¸ÐºÐ°Ñ†Ð¸Ñ','find.yourPostDesc':'Ð”ÐµÑ€Ð¶Ð¸Ñ‚Ðµ Ñ‚Ð¾Ð»ÑŒÐºÐ¾ Ð¾Ð´Ð½Ñƒ Ð°ÐºÑ‚Ð¸Ð²Ð½ÑƒÑŽ Ð¿ÑƒÐ±Ð»Ð¸ÐºÐ°Ñ†Ð¸ÑŽ. Ð’Ñ‹ Ð¼Ð¾Ð¶ÐµÑ‚Ðµ ÑƒÐ´Ð°Ð»Ð¸Ñ‚ÑŒ ÐµÑ‘ Ð¸ ÑÐ¾Ð·Ð´Ð°Ñ‚ÑŒ Ð½Ð¾Ð²ÑƒÑŽ Ð² Ð»ÑŽÐ±Ð¾Ðµ Ð²Ñ€ÐµÐ¼Ñ.','find.safety':'Ð‘ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑ‚ÑŒ Ð¸ ÐºÐ¾Ð½Ñ„Ð¸Ð´ÐµÐ½Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾ÑÑ‚ÑŒ','find.s1':'Ð–Ð°Ð»Ð¾Ð±Ð° Ð¸ Ð±Ð»Ð¾ÐºÐ¸Ñ€Ð¾Ð²ÐºÐ° Ð² Ð¾Ð´Ð¸Ð½ ÐºÐ»Ð¸Ðº.','find.s2':'Ð’Ð¾Ð·Ñ€Ð°ÑÑ‚ Ð½ÐµÐ¾Ð±ÑÐ·Ð°Ñ‚ÐµÐ»ÐµÐ½ Ð¸ Ð¿Ð¾ ÑƒÐ¼Ð¾Ð»Ñ‡Ð°Ð½Ð¸ÑŽ Ð½Ðµ Ð¿ÑƒÐ±Ð»Ð¸Ñ‡ÐµÐ½.','find.s3':'ÐÐ½Ñ‚Ð¸ÑÐ¿Ð°Ð¼-Ñ„Ð¸Ð»ÑŒÑ‚Ñ€Ñ‹ Ð¸ Ð°ÐºÑ‚Ð¸Ð²Ð½Ð°Ñ Ð¼Ð¾Ð´ÐµÑ€Ð°Ñ†Ð¸Ñ.','find.s4':'Ð’Ñ‹ ÐºÐ¾Ð½Ñ‚Ñ€Ð¾Ð»Ð¸Ñ€ÑƒÐµÑ‚Ðµ, ÐºÑ‚Ð¾ Ð¼Ð¾Ð¶ÐµÑ‚ Ð²Ð°Ñ Ð´Ð¾Ð±Ð°Ð²Ð¸Ñ‚ÑŒ.','find.reco':'Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´Ð°Ñ†Ð¸Ð¸ Ð´Ð»Ñ Ð²Ð°Ñ','find.noPost':'Ð£ Ð²Ð°Ñ ÐµÑ‰Ñ‘ Ð½ÐµÑ‚ Ð°ÐºÑ‚Ð¸Ð²Ð½Ð¾Ð¹ Ð¿ÑƒÐ±Ð»Ð¸ÐºÐ°Ñ†Ð¸Ð¸.','find.delete':'Ð£Ð´Ð°Ð»Ð¸Ñ‚ÑŒ','find.visit':'ÐŸÑ€Ð¾Ñ„Ð¸Ð»ÑŒ','find.add':'Ð”Ð¾Ð±Ð°Ð²Ð¸Ñ‚ÑŒ','find.report':'ÐŸÐ¾Ð¶Ð°Ð»Ð¾Ð²Ð°Ñ‚ÑŒÑÑ',
      'notif.title':'Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ','notif.subtitle':'Ð£Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ, Ð¾Ñ‚Ð²ÐµÑ‚Ñ‹, ÑÐ¾Ð±Ñ‹Ñ‚Ð¸Ñ Ð¸ Ð²Ð°Ð¶Ð½Ð°Ñ Ð°ÐºÑ‚Ð¸Ð²Ð½Ð¾ÑÑ‚ÑŒ â€” Ð²ÑÑ‘ Ð² Ð¾Ð´Ð½Ð¾Ð¼ Ð¼ÐµÑÑ‚Ðµ.','notif.all':'Ð’ÑÐµ','notif.mentions':'Ð£Ð¿Ð¾Ð¼Ð¸Ð½Ð°Ð½Ð¸Ñ','notif.friends':'Ð”Ñ€ÑƒÐ·ÑŒÑ','notif.servers':'Ð¡ÐµÑ€Ð²ÐµÑ€Ñ‹',
      'act.title':'ÐÐºÑ‚Ð¸Ð²Ð½Ð¾ÑÑ‚Ð¸','act.subtitle':'Ð¡Ð¼Ð¾Ñ‚Ñ€Ð¸Ñ‚Ðµ, Ð¸Ð³Ñ€Ð°Ð¹Ñ‚Ðµ, ÑÐ»ÑƒÑˆÐ°Ð¹Ñ‚Ðµ Ð¼ÑƒÐ·Ñ‹ÐºÑƒ Ð¸ ÑƒÑ‡Ð°ÑÑ‚Ð²ÑƒÐ¹Ñ‚Ðµ Ð² ÑÐ¾Ð±Ñ‹Ñ‚Ð¸ÑÑ… Ñ Ð´Ñ€ÑƒÐ·ÑŒÑÐ¼Ð¸ â€” Ð¿Ñ€ÑÐ¼Ð¾ Ð² TucanCord.','act.open':'ÐžÑ‚ÐºÑ€Ñ‹Ñ‚ÑŒ','act.activeNow':'ÐÐºÑ‚Ð¸Ð²Ð½Ð¾ÑÑ‚ÑŒ Ð´Ñ€ÑƒÐ·ÐµÐ¹ Ð² Ñ€ÐµÐ°Ð»ÑŒÐ½Ð¾Ð¼ Ð²Ñ€ÐµÐ¼ÐµÐ½Ð¸',
      'free.title':'Ð’ÑÑ‘. Ð‘ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾. Ð”Ð»Ñ Ð²ÑÐµÑ….','free.subtitle':'Ð’ TucanCord Ð½ÐµÑ‚ Nitro, Premium, VIP Ð¸Ð»Ð¸ Ð¿Ð¾Ð´Ð¿Ð¸ÑÐ¾Ðº. Ð’ÑÑ‘, Ñ‡Ñ‚Ð¾ Ð´Ñ€ÑƒÐ³Ð¸Ðµ Ð¿Ñ€Ð¸Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ Ð¿Ñ€ÑÑ‡ÑƒÑ‚ Ð·Ð° Ð¾Ð¿Ð»Ð°Ñ‚Ð¾Ð¹, ÑƒÐ¶Ðµ Ð²Ð°ÑˆÐµ â€” Ð±ÐµÑÐ¿Ð»Ð°Ñ‚Ð½Ð¾ Ð¸ Ð½Ð°Ð²ÑÐµÐ³Ð´Ð°.',
      'music.title':'TucanCord Music','music.searchPh':'ÐÐ°Ð¹Ñ‚Ð¸ Ð½Ð° YouTube Ð¸Ð»Ð¸ Ð²ÑÑ‚Ð°Ð²Ð¸Ñ‚ÑŒ ÑÑÑ‹Ð»ÐºÑƒ...','music.play':'Ð˜Ð³Ñ€Ð°Ñ‚ÑŒ','music.nothing':'ÐÐ¸Ñ‡ÐµÐ³Ð¾ Ð½Ðµ Ð¸Ð³Ñ€Ð°ÐµÑ‚','music.queue':'ÐžÑ‡ÐµÑ€ÐµÐ´ÑŒ','music.playlists':'ÐŸÐ»ÐµÐ¹Ð»Ð¸ÑÑ‚Ñ‹',
      'settings.search':'ÐŸÐ¾Ð¸ÑÐº Ð½Ð°ÑÑ‚Ñ€Ð¾Ð¹ÐºÐ¸','settings.group.user':'ÐÐÐ¡Ð¢Ð ÐžÐ™ÐšÐ˜ ÐŸÐžÐ›Ð¬Ð—ÐžÐ’ÐÐ¢Ð•Ð›Ð¯','settings.group.privacy':'ÐšÐžÐÐ¤Ð˜Ð”Ð•ÐÐ¦Ð˜ÐÐ›Ð¬ÐÐžÐ¡Ð¢Ð¬ Ð˜ Ð‘Ð•Ð—ÐžÐŸÐÐ¡ÐÐžÐ¡Ð¢Ð¬','settings.group.app':'ÐŸÐ Ð˜Ð›ÐžÐ–Ð•ÐÐ˜Ð•','settings.group.server':'Ð¡Ð•Ð Ð’Ð•Ð  (ÐÐ”ÐœÐ˜Ð)','settings.group.help':'ÐŸÐžÐœÐžÐ©Ð¬',
      'settings.account':'ÐœÐ¾Ñ ÑƒÑ‡Ñ‘Ñ‚Ð½Ð°Ñ Ð·Ð°Ð¿Ð¸ÑÑŒ','settings.profile':'ÐœÐ¾Ð¹ Ð¿Ñ€Ð¾Ñ„Ð¸Ð»ÑŒ','settings.personalization':'ÐŸÐµÑ€ÑÐ¾Ð½Ð°Ð»Ð¸Ð·Ð°Ñ†Ð¸Ñ','settings.appearance':'Ð¢ÐµÐ¼Ñ‹ Ð¸ Ð²Ð½ÐµÑˆÐ½Ð¸Ð¹ Ð²Ð¸Ð´','settings.notifications':'Ð£Ð²ÐµÐ´Ð¾Ð¼Ð»ÐµÐ½Ð¸Ñ','settings.sounds':'Ð—Ð²ÑƒÐºÐ¸','settings.accessibility':'Ð”Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð¾ÑÑ‚ÑŒ','settings.language':'Ð¯Ð·Ñ‹Ðº','settings.privacy':'ÐšÐ¾Ð½Ñ„Ð¸Ð´ÐµÐ½Ñ†Ð¸Ð°Ð»ÑŒÐ½Ð¾ÑÑ‚ÑŒ','settings.security':'Ð‘ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑ‚ÑŒ','settings.connections':'Ð˜Ð½Ñ‚ÐµÐ³Ñ€Ð°Ñ†Ð¸Ð¸','settings.friends':'Ð”Ñ€ÑƒÐ·ÑŒÑ','settings.voice':'Ð“Ð¾Ð»Ð¾Ñ Ð¸ Ð²Ð¸Ð´ÐµÐ¾','settings.chat':'Ð¡Ð¾Ð¾Ð±Ñ‰ÐµÐ½Ð¸Ñ Ð¸ Ñ„Ð°Ð¹Ð»Ñ‹','settings.keybinds':'Ð“Ð¾Ñ€ÑÑ‡Ð¸Ðµ ÐºÐ»Ð°Ð²Ð¸ÑˆÐ¸','settings.advanced':'Ð Ð°ÑÑˆÐ¸Ñ€ÐµÐ½Ð½Ñ‹Ðµ Ð¸Ð½ÑÑ‚Ñ€ÑƒÐ¼ÐµÐ½Ñ‚Ñ‹','settings.srvOverview':'ÐžÐ±Ð·Ð¾Ñ€','settings.srvRoles':'Ð Ð¾Ð»Ð¸ Ð¸ Ð°Ð²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ð·Ð°Ñ†Ð¸Ñ','settings.srvModeration':'ÐœÐ¾Ð´ÐµÑ€Ð°Ñ†Ð¸Ñ Ð¸ Ð±ÐµÐ·Ð¾Ð¿Ð°ÑÐ½Ð¾ÑÑ‚ÑŒ','settings.srvLogs':'Ð–ÑƒÑ€Ð½Ð°Ð» Ð°ÑƒÐ´Ð¸Ñ‚Ð°','settings.srvWelcome':'ÐŸÑ€Ð¸Ð²ÐµÑ‚ÑÑ‚Ð²Ð¸Ðµ Ð¸ Ð¿Ñ€Ð¾Ð²ÐµÑ€ÐºÐ°','settings.srvAutomations':'ÐÐ²Ñ‚Ð¾Ð¼Ð°Ñ‚Ð¸Ð·Ð°Ñ†Ð¸Ð¸','settings.srvCommunity':'Ð¡Ð¾Ð¾Ð±Ñ‰ÐµÑÑ‚Ð²Ð¾ (Ñ‚Ð¸ÐºÐµÑ‚Ñ‹, Ð¿Ñ€ÐµÐ´Ð»Ð¾Ð¶ÐµÐ½Ð¸Ñ, ÑÐ¾Ð±Ñ‹Ñ‚Ð¸Ñ)','settings.whatsnew':'Ð§Ñ‚Ð¾ Ð½Ð¾Ð²Ð¾Ð³Ð¾ Ð² TucanCord','settings.about':'Ðž TucanCord','settings.logout':'Ð’Ñ‹Ð¹Ñ‚Ð¸',
      'common.save':'Ð¡Ð¾Ñ…Ñ€Ð°Ð½Ð¸Ñ‚ÑŒ','common.cancel':'ÐžÑ‚Ð¼ÐµÐ½Ð°','common.edit':'Ð˜Ð·Ð¼ÐµÐ½Ð¸Ñ‚ÑŒ','common.delete':'Ð£Ð´Ð°Ð»Ð¸Ñ‚ÑŒ','common.create':'Ð¡Ð¾Ð·Ð´Ð°Ñ‚ÑŒ','common.close':'Ð—Ð°ÐºÑ€Ñ‹Ñ‚ÑŒ','msg.translate':'ÐŸÐµÑ€ÐµÐ²ÐµÑÑ‚Ð¸','msg.reply':'ÐžÑ‚Ð²ÐµÑ‚Ð¸Ñ‚ÑŒ','msg.pin':'Ð—Ð°ÐºÑ€ÐµÐ¿Ð¸Ñ‚ÑŒ','msg.copy':'ÐšÐ¾Ð¿Ð¸Ñ€Ð¾Ð²Ð°Ñ‚ÑŒ Ñ‚ÐµÐºÑÑ‚'
    }
  });

  Object.assign(I18N, {
    'ja': { ...EN,
      'login.tagline':'ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£ã‚¢ãƒ—ãƒªã®è‰¯ã•ã‚’ãã®ã¾ã¾ã«â€”â€”ã‚‚ã£ã¨è‡ªç”±ã«ã€ã‚‚ã£ã¨ã‚«ã‚¹ã‚¿ãƒžã‚¤ã‚ºã€ãƒšã‚¤ã‚¦ã‚©ãƒ¼ãƒ«ãªã—ã€‚','login.welcome':'ãŠã‹ãˆã‚Šãªã•ã„ï¼','login.welcomeSub':'ã¾ãŸãŠä¼šã„ã§ãã¦ã†ã‚Œã—ã„ã§ã™ï¼','login.email':'ãƒ¡ãƒ¼ãƒ«ã‚¢ãƒ‰ãƒ¬ã‚¹ã¾ãŸã¯é›»è©±ç•ªå·','login.password':'ãƒ‘ã‚¹ãƒ¯ãƒ¼ãƒ‰','login.forgot':'ãƒ‘ã‚¹ãƒ¯ãƒ¼ãƒ‰ã‚’ãŠå¿˜ã‚Œã§ã™ã‹ï¼Ÿ','login.enter':'ãƒ­ã‚°ã‚¤ãƒ³','login.needAccount':'ã‚¢ã‚«ã‚¦ãƒ³ãƒˆãŒå¿…è¦ã§ã™ã‹ï¼Ÿ','login.register':'ç™»éŒ²','login.langNote':'ã‚¤ãƒ³ã‚¿ãƒ¼ãƒ•ã‚§ãƒ¼ã‚¹å…¨ä½“ãŒã™ãã«åˆ‡ã‚Šæ›¿ã‚ã‚Šã¾ã™ã€‚è¨€èªžã¯å¾Œã‹ã‚‰è¨­å®šã§å¤‰æ›´ã§ãã¾ã™ã€‚',
      'guide.eyebrow':'ã¯ã˜ã‚ã«','guide.title':'TucanCordã¸ã‚ˆã†ã“ãï¼','guide.subtitle':'TucanCordã®é•ã„ã‚’ãƒã‚§ãƒƒã‚¯ã€‚é …ç›®ã‚’ã‚¯ãƒªãƒƒã‚¯ã™ã‚‹ã¨ã€ãƒ­ã‚°ã‚¤ãƒ³å¾Œã«ãã®å ´æ‰€ã¸ç§»å‹•ã§ãã¾ã™ã€‚','guide.footer':'ã“ã®ã‚¬ã‚¤ãƒ‰ã¯å¾Œã§ <strong>è¨­å®š &gt; ãƒ˜ãƒ«ãƒ— &gt; TucanCordã®æ–°æ©Ÿèƒ½</strong> ã‹ã‚‰è¦‹è¿”ã›ã¾ã™ã€‚å¿…é ˆã§ã¯ã‚ã‚Šã¾ã›ã‚“ã€‚','guide.go':'ç§»å‹• â†’',
      'nav.friends':'ãƒ•ãƒ¬ãƒ³ãƒ‰','nav.premiumFree':'ã™ã¹ã¦ç„¡æ–™','nav.shop':'ãƒ†ãƒ¼ãƒžã‚·ãƒ§ãƒƒãƒ—','sidebar.search':'ä¼šè©±ã‚’æ¤œç´¢ã¾ãŸã¯é–‹å§‹','sidebar.dmTitle':'ãƒ€ã‚¤ãƒ¬ã‚¯ãƒˆãƒ¡ãƒƒã‚»ãƒ¼ã‚¸','status.online':'ã‚ªãƒ³ãƒ©ã‚¤ãƒ³','status.idle':'é€€å¸­ä¸­','status.dnd':'å–ã‚Šè¾¼ã¿ä¸­','status.offline':'ã‚ªãƒ•ãƒ©ã‚¤ãƒ³','top.search':'æ¤œç´¢',
      'chat.placeholder':'#{channel} ã«ãƒ¡ãƒƒã‚»ãƒ¼ã‚¸ã‚’é€ä¿¡','chat.hint':'ãƒ’ãƒ³ãƒˆ: + ãƒœã‚¿ãƒ³ã§æœ€å¤§500MBã®ãƒ•ã‚¡ã‚¤ãƒ«ã‚’é€ä¿¡ã§ãã¾ã™ã€‚ã™ã¹ã¦ç„¡æ–™ã€Nitroä¸è¦ã€‚','chat.welcome':'#{channel} ã¸ã‚ˆã†ã“ãï¼','chat.welcomeSub':'ã“ã“ãŒ #{channel} ãƒãƒ£ãƒ³ãƒãƒ«ã®å§‹ã¾ã‚Šã§ã™ã€‚',
      'explore.title':'ã‚µãƒ¼ãƒãƒ¼ã‚’æŽ¢ã™','explore.subtitle':'ç´ æ™´ã‚‰ã—ã„ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£ã‚’è¦‹ã¤ã‘ã‚ˆã†ã€‚ãƒšã‚¤ã‚¦ã‚©ãƒ¼ãƒ«ã‚‚ä¸è‡ªç„¶ãªåˆ¶é™ã‚‚ã‚ã‚Šã¾ã›ã‚“ã€‚','explore.search':'ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£ã‚’æŽ¢ã™','explore.searchBtn':'æ¤œç´¢','explore.all':'ã™ã¹ã¦','explore.games':'ã‚²ãƒ¼ãƒ ','explore.music':'éŸ³æ¥½','explore.study':'å­¦ç¿’','explore.tech':'ãƒ†ãƒƒã‚¯','explore.art':'ã‚¢ãƒ¼ãƒˆ',
      'find.eyebrow':'ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£','find.title':'ãƒ•ãƒ¬ãƒ³ãƒ‰ã‚’æŽ¢ã™','find.subtitle':'å…±é€šã®è¶£å‘³ã‚’æŒã¤äººã¨å‡ºä¼šãˆã‚‹ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£æŽ²ç¤ºæ¿ã€‚å„ã‚¢ã‚«ã‚¦ãƒ³ãƒˆã¯åŒæ™‚ã«1ã¤ã®æŠ•ç¨¿ã ã‘æœ‰åŠ¹ã«ã§ãã¾ã™ã€‚','find.create':'+ æŠ•ç¨¿ã‚’ä½œæˆ','find.filter':'èˆˆå‘³ãƒ»ã‚²ãƒ¼ãƒ ãƒ»åå‰ã§çµžã‚Šè¾¼ã¿...','find.anyLang':'ã™ã¹ã¦ã®è¨€èªž','find.anyGame':'ã™ã¹ã¦ã®ã‚²ãƒ¼ãƒ ','find.yourPost':'ã‚ãªãŸã®æŠ•ç¨¿','find.yourPostDesc':'æœ‰åŠ¹ãªæŠ•ç¨¿ã¯1ã¤ã ã‘ã€‚ã„ã¤ã§ã‚‚å‰Šé™¤ã—ã¦æ–°ã—ãä½œæˆã§ãã¾ã™ã€‚','find.safety':'å®‰å…¨ã¨ãƒ—ãƒ©ã‚¤ãƒã‚·ãƒ¼','find.s1':'ãƒ¯ãƒ³ã‚¯ãƒªãƒƒã‚¯ã§é€šå ±ãƒ»ãƒ–ãƒ­ãƒƒã‚¯ã€‚','find.s2':'å¹´é½¢ã¯ä»»æ„ã§ã€ãƒ‡ãƒ•ã‚©ãƒ«ãƒˆã§ã¯éžå…¬é–‹ã§ã™ã€‚','find.s3':'ã‚¹ãƒ‘ãƒ å¯¾ç­–ã¨ã‚¢ã‚¯ãƒ†ã‚£ãƒ–ãªãƒ¢ãƒ‡ãƒ¬ãƒ¼ã‚·ãƒ§ãƒ³ã€‚','find.s4':'èª°ãŒã‚ãªãŸã‚’è¿½åŠ ã§ãã‚‹ã‹ã‚’ç®¡ç†ã§ãã¾ã™ã€‚','find.reco':'ã‚ãªãŸã¸ã®ãŠã™ã™ã‚','find.noPost':'ã¾ã æŠ•ç¨¿ãŒã‚ã‚Šã¾ã›ã‚“ã€‚','find.delete':'å‰Šé™¤','find.visit':'ãƒ—ãƒ­ãƒ•ã‚£ãƒ¼ãƒ«ã‚’è¦‹ã‚‹','find.add':'è¿½åŠ ','find.report':'é€šå ±',
      'notif.title':'é€šçŸ¥','notif.subtitle':'ãƒ¡ãƒ³ã‚·ãƒ§ãƒ³ã€è¿”ä¿¡ã€ã‚¤ãƒ™ãƒ³ãƒˆã€é‡è¦ãªã‚¢ã‚¯ãƒ†ã‚£ãƒ“ãƒ†ã‚£ã‚’ä¸€ã‹æ‰€ã§ã€‚','notif.all':'ã™ã¹ã¦','notif.mentions':'ãƒ¡ãƒ³ã‚·ãƒ§ãƒ³','notif.friends':'ãƒ•ãƒ¬ãƒ³ãƒ‰','notif.servers':'ã‚µãƒ¼ãƒãƒ¼',
      'act.title':'ã‚¢ã‚¯ãƒ†ã‚£ãƒ“ãƒ†ã‚£','act.subtitle':'è¦–è´ã€ã‚²ãƒ¼ãƒ ã€éŸ³æ¥½ã€ã‚¤ãƒ™ãƒ³ãƒˆã‚’å‹é”ã¨ä¸€ç·’ã« â€” TucanCordå†…ã§ã€‚','act.open':'é–‹ã','act.activeNow':'ãƒ•ãƒ¬ãƒ³ãƒ‰ã®ãƒªã‚¢ãƒ«ã‚¿ã‚¤ãƒ ã‚¢ã‚¯ãƒ†ã‚£ãƒ“ãƒ†ã‚£',
      'free.title':'ã™ã¹ã¦ã€‚ç„¡æ–™ã€‚ã¿ã‚“ãªã«ã€‚','free.subtitle':'TucanCordã«Nitroã€Premiumã€VIPã€ã‚µãƒ–ã‚¹ã‚¯ã¯ã‚ã‚Šã¾ã›ã‚“ã€‚ä»–ã®ã‚¢ãƒ—ãƒªãŒæœ‰æ–™ã«ã™ã‚‹æ©Ÿèƒ½ã‚‚ã€ã™ã¹ã¦ç„¡æ–™ã§ä½¿ãˆã¾ã™ã€‚',
      'music.title':'TucanCord Music','music.searchPh':'YouTubeã‚’æ¤œç´¢ã¾ãŸã¯ãƒªãƒ³ã‚¯ã‚’è²¼ã‚Šä»˜ã‘...','music.play':'å†ç”Ÿ','music.nothing':'å†ç”Ÿä¸­ã®æ›²ã¯ã‚ã‚Šã¾ã›ã‚“','music.queue':'ã‚­ãƒ¥ãƒ¼','music.playlists':'ãƒ—ãƒ¬ã‚¤ãƒªã‚¹ãƒˆ',
      'settings.search':'è¨­å®šã‚’æ¤œç´¢','settings.group.user':'ãƒ¦ãƒ¼ã‚¶ãƒ¼è¨­å®š','settings.group.privacy':'ãƒ—ãƒ©ã‚¤ãƒã‚·ãƒ¼ã¨å®‰å…¨','settings.group.app':'ã‚¢ãƒ—ãƒª','settings.group.server':'ã‚µãƒ¼ãƒãƒ¼ï¼ˆç®¡ç†ï¼‰','settings.group.help':'ãƒ˜ãƒ«ãƒ—',
      'settings.account':'ãƒžã‚¤ã‚¢ã‚«ã‚¦ãƒ³ãƒˆ','settings.profile':'ãƒ—ãƒ­ãƒ•ã‚£ãƒ¼ãƒ«','settings.personalization':'ãƒ‘ãƒ¼ã‚½ãƒŠãƒ©ã‚¤ã‚º','settings.appearance':'ãƒ†ãƒ¼ãƒžã¨å¤–è¦³','settings.notifications':'é€šçŸ¥','settings.sounds':'ã‚µã‚¦ãƒ³ãƒ‰','settings.accessibility':'ã‚¢ã‚¯ã‚»ã‚·ãƒ“ãƒªãƒ†ã‚£','settings.language':'è¨€èªž','settings.privacy':'ãƒ—ãƒ©ã‚¤ãƒã‚·ãƒ¼','settings.security':'ã‚»ã‚­ãƒ¥ãƒªãƒ†ã‚£','settings.connections':'é€£æº','settings.friends':'ãƒ•ãƒ¬ãƒ³ãƒ‰','settings.voice':'ãƒœã‚¤ã‚¹ï¼†ãƒ“ãƒ‡ã‚ª','settings.chat':'ãƒ¡ãƒƒã‚»ãƒ¼ã‚¸ã¨ãƒ•ã‚¡ã‚¤ãƒ«','settings.keybinds':'ã‚­ãƒ¼å‰²ã‚Šå½“ã¦','settings.advanced':'é«˜åº¦ãªãƒ„ãƒ¼ãƒ«','settings.srvOverview':'æ¦‚è¦','settings.srvRoles':'ãƒ­ãƒ¼ãƒ«ã¨è‡ªå‹•åŒ–','settings.srvModeration':'ãƒ¢ãƒ‡ãƒ¬ãƒ¼ã‚·ãƒ§ãƒ³ã¨å®‰å…¨','settings.srvLogs':'ç›£æŸ»ãƒ­ã‚°','settings.srvWelcome':'ã‚ˆã†ã“ãï¼†èªè¨¼','settings.srvAutomations':'è‡ªå‹•åŒ–','settings.srvCommunity':'ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£ï¼ˆãƒã‚±ãƒƒãƒˆãƒ»ææ¡ˆãƒ»ã‚¤ãƒ™ãƒ³ãƒˆï¼‰','settings.whatsnew':'TucanCordã®æ–°æ©Ÿèƒ½','settings.about':'TucanCordã«ã¤ã„ã¦','settings.logout':'ãƒ­ã‚°ã‚¢ã‚¦ãƒˆ',
      'common.save':'ä¿å­˜','common.cancel':'ã‚­ãƒ£ãƒ³ã‚»ãƒ«','common.edit':'ç·¨é›†','common.delete':'å‰Šé™¤','common.create':'ä½œæˆ','common.close':'é–‰ã˜ã‚‹','msg.translate':'ç¿»è¨³','msg.reply':'è¿”ä¿¡','msg.pin':'ãƒ”ãƒ³ç•™ã‚','msg.copy':'ãƒ†ã‚­ã‚¹ãƒˆã‚’ã‚³ãƒ”ãƒ¼'
    },
    'ko': { ...EN,
      'login.tagline':'ì»¤ë®¤ë‹ˆí‹° ì•±ì˜ ì¢‹ì€ ì ì€ ê·¸ëŒ€ë¡œ â€” ë” ë§Žì€ ìžìœ , ë” ë§Žì€ ì»¤ìŠ¤í„°ë§ˆì´ì§•, íŽ˜ì´ì›” ì—†ìŒ.','login.welcome':'ë‹¤ì‹œ ì˜¤ì‹  ê²ƒì„ í™˜ì˜í•©ë‹ˆë‹¤!','login.welcomeSub':'ë‹¤ì‹œ ë§Œë‚˜ì„œ ì •ë§ ë°˜ê°€ì›Œìš”!','login.email':'ì´ë©”ì¼ ë˜ëŠ” ì „í™”ë²ˆí˜¸','login.password':'ë¹„ë°€ë²ˆí˜¸','login.forgot':'ë¹„ë°€ë²ˆí˜¸ë¥¼ ìžŠìœ¼ì…¨ë‚˜ìš”?','login.enter':'ë¡œê·¸ì¸','login.needAccount':'ê³„ì •ì´ í•„ìš”í•˜ì‹ ê°€ìš”?','login.register':'ê°€ìž…í•˜ê¸°','login.langNote':'ì¸í„°íŽ˜ì´ìŠ¤ ì „ì²´ê°€ ì¦‰ì‹œ ë°”ë€ë‹ˆë‹¤. ë‚˜ì¤‘ì— ì„¤ì •ì—ì„œ ì–¸ì–´ë¥¼ ë³€ê²½í•  ìˆ˜ ìžˆì–´ìš”.',
      'guide.eyebrow':'ì‹œìž‘í•˜ê¸°','guide.title':'TucanCordì— ì˜¤ì‹  ê²ƒì„ í™˜ì˜í•©ë‹ˆë‹¤!','guide.subtitle':'TucanCordê°€ ë‹¤ë¥¸ ì ì„ í™•ì¸í•´ ë³´ì„¸ìš”. í•­ëª©ì„ í´ë¦­í•˜ë©´ ë¡œê·¸ì¸ í›„ ë°”ë¡œ ì´ë™í•©ë‹ˆë‹¤.','guide.footer':'ì´ ê°€ì´ë“œëŠ” ë‚˜ì¤‘ì— <strong>ì„¤ì • &gt; ë„ì›€ë§ &gt; TucanCord ìƒˆì†Œì‹</strong>ì—ì„œ ë‹¤ì‹œ ë³¼ ìˆ˜ ìžˆìŠµë‹ˆë‹¤. í•„ìˆ˜ëŠ” ì•„ë‹ˆì—ìš”.','guide.go':'ì´ë™ â†’',
      'nav.friends':'ì¹œêµ¬','nav.premiumFree':'ëª¨ë‘ ë¬´ë£Œ','nav.shop':'í…Œë§ˆ ìƒì ','sidebar.search':'ëŒ€í™” ì°¾ê¸° ë˜ëŠ” ì‹œìž‘í•˜ê¸°','sidebar.dmTitle':'ë‹¤ì´ë ‰íŠ¸ ë©”ì‹œì§€','status.online':'ì˜¨ë¼ì¸','status.idle':'ìžë¦¬ ë¹„ì›€','status.dnd':'ë°©í•´ ê¸ˆì§€','status.offline':'ì˜¤í”„ë¼ì¸','top.search':'ê²€ìƒ‰',
      'chat.placeholder':'#{channel}ì— ë©”ì‹œì§€ ë³´ë‚´ê¸°','chat.hint':'íŒ: + ë²„íŠ¼ìœ¼ë¡œ ìµœëŒ€ 500MB íŒŒì¼ì„ ì—…ë¡œë“œí•˜ì„¸ìš”. ëª¨ë‘ ë¬´ë£Œ, Nitro í•„ìš” ì—†ìŒ.',
      'explore.title':'ì„œë²„ íƒìƒ‰','explore.subtitle':'ë©‹ì§„ ì»¤ë®¤ë‹ˆí‹°ë¥¼ ì°¾ì•„ë³´ì„¸ìš”. íŽ˜ì´ì›”ë„, ì¸ìœ„ì ì¸ ì œí•œë„ ì—†ìŠµë‹ˆë‹¤.','explore.search':'ì»¤ë®¤ë‹ˆí‹° íƒìƒ‰','explore.searchBtn':'ê²€ìƒ‰','explore.all':'ì „ì²´','explore.games':'ê²Œìž„','explore.music':'ìŒì•…','explore.study':'ê³µë¶€','explore.tech':'ê¸°ìˆ ','explore.art':'ì•„íŠ¸',
      'find.eyebrow':'ì»¤ë®¤ë‹ˆí‹°','find.title':'ì¹œêµ¬ ì°¾ê¸°','find.subtitle':'ê´€ì‹¬ì‚¬ê°€ ê°™ì€ ì‚¬ëžŒë“¤ì„ ë§Œë‚˜ëŠ” ì»¤ë®¤ë‹ˆí‹° ê²Œì‹œíŒ. ê³„ì •ë‹¹ í™œì„± ê²Œì‹œê¸€ 1ê°œë§Œ ìœ ì§€í•  ìˆ˜ ìžˆì–´ìš”.','find.create':'+ ë‚´ ê²Œì‹œê¸€ ë§Œë“¤ê¸°','find.filter':'ê´€ì‹¬ì‚¬, ê²Œìž„, ì´ë¦„ìœ¼ë¡œ í•„í„°...','find.anyLang':'ëª¨ë“  ì–¸ì–´','find.anyGame':'ëª¨ë“  ê²Œìž„','find.yourPost':'ë‚´ ê²Œì‹œê¸€','find.yourPostDesc':'í™œì„± ê²Œì‹œê¸€ì€ í•˜ë‚˜ë§Œ ìœ ì§€í•˜ì„¸ìš”. ì–¸ì œë“  ì‚­ì œí•˜ê³  ìƒˆë¡œ ë§Œë“¤ ìˆ˜ ìžˆìŠµë‹ˆë‹¤.','find.safety':'ì•ˆì „ ë° ê°œì¸ì •ë³´','find.s1':'í•œ ë²ˆì˜ í´ë¦­ìœ¼ë¡œ ì‹ ê³  ë° ì°¨ë‹¨.','find.s2':'ë‚˜ì´ëŠ” ì„ íƒ ì‚¬í•­ì´ë©° ê¸°ë³¸ì ìœ¼ë¡œ ê³µê°œë˜ì§€ ì•ŠìŠµë‹ˆë‹¤.','find.s3':'ìŠ¤íŒ¸ ë°©ì§€ í•„í„°ì™€ ì ê·¹ì ì¸ ê´€ë¦¬.','find.s4':'ëˆ„ê°€ ë‚˜ë¥¼ ì¶”ê°€í•  ìˆ˜ ìžˆëŠ”ì§€ ì§ì ‘ ê´€ë¦¬í•˜ì„¸ìš”.','find.reco':'ì¶”ì²œ ì¹œêµ¬','find.noPost':'ì•„ì§ í™œì„± ê²Œì‹œê¸€ì´ ì—†ìŠµë‹ˆë‹¤.','find.delete':'ì‚­ì œ','find.visit':'í”„ë¡œí•„ ë³´ê¸°','find.add':'ì¶”ê°€','find.report':'ì‹ ê³ ',
      'notif.title':'ì•Œë¦¼','notif.subtitle':'ë©˜ì…˜, ë‹µìž¥, ì´ë²¤íŠ¸, ì¤‘ìš”í•œ í™œë™ì„ í•œê³³ì—ì„œ.','notif.all':'ì „ì²´','notif.mentions':'ë©˜ì…˜','notif.friends':'ì¹œêµ¬','notif.servers':'ì„œë²„',
      'act.title':'í™œë™','act.subtitle':'ì¹œêµ¬ë“¤ê³¼ í•¨ê»˜ ì‹œì²­, ê²Œìž„, ìŒì•… ê°ìƒ, ì´ë²¤íŠ¸ ì°¸ì—¬ â€” TucanCord ì•ˆì—ì„œ.','act.open':'ì—´ê¸°','act.activeNow':'ì¹œêµ¬ ì‹¤ì‹œê°„ í™œë™',
      'free.title':'ëª¨ë“  ê²ƒ. ë¬´ë£Œ. ëª¨ë‘ì—ê²Œ.','free.subtitle':'TucanCordì—ëŠ” Nitro, Premium, VIP, êµ¬ë…ì´ ì—†ìŠµë‹ˆë‹¤. ë‹¤ë¥¸ ì•±ì´ ê²°ì œ ë’¤ì— ìˆ¨ê¸°ëŠ” ëª¨ë“  ê¸°ëŠ¥ì´ ì´ë¯¸ ë¬´ë£Œìž…ë‹ˆë‹¤.',
      'music.title':'TucanCord Music','music.searchPh':'YouTube ê²€ìƒ‰ ë˜ëŠ” ë§í¬ ë¶™ì—¬ë„£ê¸°...','music.play':'ìž¬ìƒ','music.nothing':'ìž¬ìƒ ì¤‘ì¸ í•­ëª© ì—†ìŒ','music.queue':'ëŒ€ê¸°ì—´','music.playlists':'í”Œë ˆì´ë¦¬ìŠ¤íŠ¸',
      'settings.search':'ì„¤ì • ê²€ìƒ‰','settings.group.user':'ì‚¬ìš©ìž ì„¤ì •','settings.group.privacy':'ê°œì¸ì •ë³´ ë° ë³´ì•ˆ','settings.group.app':'ì•±','settings.group.server':'ì„œë²„ (ê´€ë¦¬ìž)','settings.group.help':'ë„ì›€ë§',
      'settings.account':'ë‚´ ê³„ì •','settings.profile':'ë‚´ í”„ë¡œí•„','settings.personalization':'ê°œì¸ ì„¤ì •','settings.appearance':'í…Œë§ˆ ë° ì™¸ê´€','settings.notifications':'ì•Œë¦¼','settings.sounds':'ì†Œë¦¬','settings.accessibility':'ì ‘ê·¼ì„±','settings.language':'ì–¸ì–´','settings.privacy':'ê°œì¸ì •ë³´','settings.security':'ë³´ì•ˆ','settings.connections':'ì—°ê²°','settings.friends':'ì¹œêµ¬','settings.voice':'ìŒì„± ë° ë¹„ë””ì˜¤','settings.chat':'ë©”ì‹œì§€ ë° íŒŒì¼','settings.keybinds':'ë‹¨ì¶•í‚¤','settings.advanced':'ê³ ê¸‰ ë„êµ¬','settings.srvOverview':'ê°œìš”','settings.srvRoles':'ì—­í•  ë° ìžë™í™”','settings.srvModeration':'ê´€ë¦¬ ë° ì•ˆì „','settings.srvLogs':'ê°ì‚¬ ë¡œê·¸','settings.srvWelcome':'í™˜ì˜ ë° ì¸ì¦','settings.srvAutomations':'ìžë™í™”','settings.srvCommunity':'ì»¤ë®¤ë‹ˆí‹°(í‹°ì¼“, ì œì•ˆ, ì´ë²¤íŠ¸)','settings.whatsnew':'TucanCord ìƒˆì†Œì‹','settings.about':'TucanCord ì •ë³´','settings.logout':'ë¡œê·¸ì•„ì›ƒ',
      'common.save':'ì €ìž¥','common.cancel':'ì·¨ì†Œ','common.edit':'íŽ¸ì§‘','common.delete':'ì‚­ì œ','common.create':'ë§Œë“¤ê¸°','common.close':'ë‹«ê¸°','msg.translate':'ë²ˆì—­','msg.reply':'ë‹µìž¥','msg.pin':'ê³ ì •','msg.copy':'í…ìŠ¤íŠ¸ ë³µì‚¬'
    },
    'zh-CN': { ...EN,
      'login.tagline':'ä½ å–œçˆ±çš„ç¤¾åŒºåº”ç”¨çš„ä¸€åˆ‡â€”â€”æ›´è‡ªç”±ã€æ›´ä¸ªæ€§åŒ–ã€é›¶ä»˜è´¹å¢™ã€‚','login.welcome':'æ¬¢è¿Žå›žæ¥ï¼','login.welcomeSub':'å¾ˆé«˜å…´å†æ¬¡è§åˆ°ä½ ï¼','login.email':'ç”µå­é‚®ç®±æˆ–ç”µè¯å·ç ','login.password':'å¯†ç ','login.forgot':'å¿˜è®°å¯†ç ï¼Ÿ','login.enter':'ç™»å½•','login.needAccount':'éœ€è¦ä¸€ä¸ªè´¦å·ï¼Ÿ','login.register':'æ³¨å†Œ','login.langNote':'æ•´ä¸ªç•Œé¢ä¼šç«‹å³åˆ‡æ¢ã€‚ä½ å¯ä»¥ç¨åŽåœ¨è®¾ç½®ä¸­æ›´æ”¹è¯­è¨€ã€‚',
      'guide.eyebrow':'å…¥é—¨','guide.title':'æ¬¢è¿Žæ¥åˆ° TucanCordï¼','guide.subtitle':'äº†è§£ TucanCord çš„ä¸åŒä¹‹å¤„ã€‚ç‚¹å‡»é¡¹ç›®å¯åœ¨ç™»å½•åŽç›´æŽ¥è·³è½¬ã€‚','guide.footer':'ä½ å¯ä»¥ç¨åŽåœ¨ <strong>è®¾ç½® &gt; å¸®åŠ© &gt; TucanCord æ–°åŠŸèƒ½</strong> ä¸­å†æ¬¡æŸ¥çœ‹æœ¬æŒ‡å—ã€‚æ²¡æœ‰ä»»ä½•å¼ºåˆ¶å†…å®¹ã€‚','guide.go':'å‰å¾€ â†’',
      'nav.friends':'å¥½å‹','nav.premiumFree':'å…¨éƒ¨å…è´¹','nav.shop':'ä¸»é¢˜å•†åº—','sidebar.search':'æŸ¥æ‰¾æˆ–å¼€å§‹å¯¹è¯','sidebar.dmTitle':'ç§ä¿¡','status.online':'åœ¨çº¿','status.idle':'é—²ç½®','status.dnd':'è¯·å‹¿æ‰“æ‰°','status.offline':'ç¦»çº¿','top.search':'æœç´¢',
      'chat.placeholder':'ç»™ #{channel} å‘æ¶ˆæ¯','chat.hint':'æç¤ºï¼šä½¿ç”¨ + æŒ‰é’®ä¸Šä¼ æœ€å¤§ 500 MB çš„æ–‡ä»¶ã€‚å…¨éƒ¨å…è´¹ï¼Œæ— éœ€ Nitroã€‚',
      'explore.title':'æŽ¢ç´¢æœåŠ¡å™¨','explore.subtitle':'å‘çŽ°ç²¾å½©ç¤¾åŒºã€‚æ²¡æœ‰ä»˜è´¹å¢™ï¼Œæ²¡æœ‰äººä¸ºé™åˆ¶ã€‚','explore.search':'æŽ¢ç´¢ç¤¾åŒº','explore.searchBtn':'æœç´¢','explore.all':'å…¨éƒ¨','explore.games':'æ¸¸æˆ','explore.music':'éŸ³ä¹','explore.study':'å­¦ä¹ ','explore.tech':'ç§‘æŠ€','explore.art':'è‰ºæœ¯',
      'find.eyebrow':'ç¤¾åŒº','find.title':'å¯»æ‰¾å¥½å‹','find.subtitle':'ä¸€ä¸ªå¯»æ‰¾å¿—åŒé“åˆæœ‹å‹çš„ç¤¾åŒºå¢™ã€‚æ¯ä¸ªè´¦å·ä¸€æ¬¡åªèƒ½ä¿ç•™ä¸€æ¡æœ‰æ•ˆå¸–å­ã€‚','find.create':'+ åˆ›å»ºæˆ‘çš„å¸–å­','find.filter':'æŒ‰å…´è¶£ã€æ¸¸æˆæˆ–åç§°ç­›é€‰...','find.anyLang':'ä»»ä½•è¯­è¨€','find.anyGame':'ä»»ä½•æ¸¸æˆ','find.yourPost':'ä½ çš„å¸–å­','find.yourPostDesc':'åªä¿ç•™ä¸€æ¡æœ‰æ•ˆå¸–å­ã€‚ä½ å¯ä»¥éšæ—¶åˆ é™¤å¹¶é‡æ–°åˆ›å»ºã€‚','find.safety':'å®‰å…¨ä¸Žéšç§','find.s1':'ä¸€é”®ä¸¾æŠ¥å’Œå±è”½ã€‚','find.s2':'å¹´é¾„å¯é€‰ï¼Œé»˜è®¤ä¸å…¬å¼€ã€‚','find.s3':'ååžƒåœ¾è¿‡æ»¤å’Œä¸»åŠ¨å®¡æ ¸ã€‚','find.s4':'ä½ å¯ä»¥æŽ§åˆ¶è°èƒ½æ·»åŠ ä½ ã€‚','find.reco':'ä¸ºä½ æŽ¨è','find.noPost':'ä½ è¿˜æ²¡æœ‰æœ‰æ•ˆå¸–å­ã€‚','find.delete':'åˆ é™¤','find.visit':'æŸ¥çœ‹èµ„æ–™','find.add':'æ·»åŠ ','find.report':'ä¸¾æŠ¥',
      'notif.title':'é€šçŸ¥','notif.subtitle':'æåŠã€å›žå¤ã€æ´»åŠ¨å’Œé‡è¦åŠ¨æ€â€”â€”å°½åœ¨ä¸€å¤„ã€‚','notif.all':'å…¨éƒ¨','notif.mentions':'æåŠ','notif.friends':'å¥½å‹','notif.servers':'æœåŠ¡å™¨',
      'act.title':'æ´»åŠ¨','act.subtitle':'ä¸Žæœ‹å‹ä¸€èµ·è§‚çœ‹ã€æ¸¸æˆã€å¬éŸ³ä¹å’Œå‚åŠ æ´»åŠ¨â€”â€”å°±åœ¨ TucanCord å†…ã€‚','act.open':'æ‰“å¼€','act.activeNow':'å¥½å‹å®žæ—¶åŠ¨æ€',
      'free.title':'ä¸€åˆ‡ã€‚å…è´¹ã€‚äººäººå¯ç”¨ã€‚','free.subtitle':'TucanCord æ²¡æœ‰ Nitroã€Premiumã€VIP æˆ–è®¢é˜…ã€‚å…¶ä»–åº”ç”¨ä»˜è´¹é”å®šçš„åŠŸèƒ½ï¼Œåœ¨è¿™é‡Œå…¨éƒ¨å…è´¹ã€‚',
      'music.title':'TucanCord Music','music.searchPh':'æœç´¢ YouTube æˆ–ç²˜è´´é“¾æŽ¥...','music.play':'æ’­æ”¾','music.nothing':'æš‚æ— æ’­æ”¾','music.queue':'é˜Ÿåˆ—','music.playlists':'æ’­æ”¾åˆ—è¡¨',
      'settings.search':'æœç´¢è®¾ç½®','settings.group.user':'ç”¨æˆ·è®¾ç½®','settings.group.privacy':'éšç§ä¸Žå®‰å…¨','settings.group.app':'åº”ç”¨','settings.group.server':'æœåŠ¡å™¨ï¼ˆç®¡ç†å‘˜ï¼‰','settings.group.help':'å¸®åŠ©',
      'settings.account':'æˆ‘çš„è´¦å·','settings.profile':'æˆ‘çš„ä¸ªäººèµ„æ–™','settings.personalization':'ä¸ªæ€§åŒ–','settings.appearance':'ä¸»é¢˜ä¸Žå¤–è§‚','settings.notifications':'é€šçŸ¥','settings.sounds':'å£°éŸ³','settings.accessibility':'æ— éšœç¢','settings.language':'è¯­è¨€','settings.privacy':'éšç§','settings.security':'å®‰å…¨','settings.connections':'è¿žæŽ¥','settings.friends':'å¥½å‹','settings.voice':'è¯­éŸ³ä¸Žè§†é¢‘','settings.chat':'æ¶ˆæ¯ä¸Žæ–‡ä»¶','settings.keybinds':'å¿«æ·é”®','settings.advanced':'é«˜çº§å·¥å…·','settings.srvOverview':'æ¦‚è§ˆ','settings.srvRoles':'è§’è‰²ä¸Žè‡ªåŠ¨åŒ–','settings.srvModeration':'å®¡æ ¸ä¸Žå®‰å…¨','settings.srvLogs':'å®¡æ ¸æ—¥å¿—','settings.srvWelcome':'æ¬¢è¿Žä¸ŽéªŒè¯','settings.srvAutomations':'è‡ªåŠ¨åŒ–','settings.srvCommunity':'ç¤¾åŒºï¼ˆå·¥å•ã€å»ºè®®ã€æ´»åŠ¨ï¼‰','settings.whatsnew':'TucanCord æ–°åŠŸèƒ½','settings.about':'å…³äºŽ TucanCord','settings.logout':'é€€å‡ºç™»å½•',
      'common.save':'ä¿å­˜','common.cancel':'å–æ¶ˆ','common.edit':'ç¼–è¾‘','common.delete':'åˆ é™¤','common.create':'åˆ›å»º','common.close':'å…³é—­','msg.translate':'ç¿»è¯‘','msg.reply':'å›žå¤','msg.pin':'ç½®é¡¶','msg.copy':'å¤åˆ¶æ–‡æœ¬'
    },
    'zh-TW': { ...EN,
      'login.tagline':'ä½ å–œæ„›çš„ç¤¾ç¾¤æ‡‰ç”¨çš„ä¸€åˆ‡â€”â€”æ›´è‡ªç”±ã€æ›´å€‹äººåŒ–ã€é›¶ä»˜è²»ç‰†ã€‚','login.welcome':'æ­¡è¿Žå›žä¾†ï¼','login.welcomeSub':'å¾ˆé«˜èˆˆå†æ¬¡è¦‹åˆ°ä½ ï¼','login.email':'é›»å­éƒµä»¶æˆ–é›»è©±è™Ÿç¢¼','login.password':'å¯†ç¢¼','login.forgot':'å¿˜è¨˜å¯†ç¢¼ï¼Ÿ','login.enter':'ç™»å…¥','login.needAccount':'éœ€è¦å¸³è™Ÿï¼Ÿ','login.register':'è¨»å†Š','login.langNote':'æ•´å€‹ä»‹é¢æœƒç«‹å³åˆ‡æ›ã€‚ä½ å¯ä»¥ç¨å¾Œåœ¨è¨­å®šä¸­æ›´æ”¹èªžè¨€ã€‚',
      'guide.eyebrow':'å…¥é–€','guide.title':'æ­¡è¿Žä¾†åˆ° TucanCordï¼','guide.subtitle':'äº†è§£ TucanCord çš„ä¸åŒä¹‹è™•ã€‚é»žæ“Šé …ç›®å¯åœ¨ç™»å…¥å¾Œç›´æŽ¥å‰å¾€ã€‚','guide.footer':'ä½ å¯ä»¥ç¨å¾Œåœ¨ <strong>è¨­å®š &gt; èªªæ˜Ž &gt; TucanCord æ–°åŠŸèƒ½</strong> å†æ¬¡æŸ¥çœ‹æœ¬æŒ‡å—ã€‚æ²’æœ‰ä»»ä½•å¼·åˆ¶å…§å®¹ã€‚','guide.go':'å‰å¾€ â†’',
      'nav.friends':'å¥½å‹','nav.premiumFree':'å…¨éƒ¨å…è²»','nav.shop':'ä¸»é¡Œå•†åº—','sidebar.search':'å°‹æ‰¾æˆ–é–‹å§‹å°è©±','sidebar.dmTitle':'ç§äººè¨Šæ¯','status.online':'ä¸Šç·š','status.idle':'é–’ç½®','status.dnd':'è«‹å‹¿æ‰“æ“¾','status.offline':'é›¢ç·š','top.search':'æœå°‹',
      'chat.placeholder':'å‚³è¨Šæ¯åˆ° #{channel}','chat.hint':'æç¤ºï¼šä½¿ç”¨ + æŒ‰éˆ•ä¸Šå‚³æœ€å¤§ 500 MB çš„æª”æ¡ˆã€‚å…¨éƒ¨å…è²»ï¼Œç„¡éœ€ Nitroã€‚',
      'explore.title':'æŽ¢ç´¢ä¼ºæœå™¨','explore.subtitle':'ç™¼ç¾ç²¾å½©ç¤¾ç¾¤ã€‚æ²’æœ‰ä»˜è²»ç‰†ï¼Œæ²’æœ‰äººç‚ºé™åˆ¶ã€‚','explore.search':'æŽ¢ç´¢ç¤¾ç¾¤','explore.searchBtn':'æœå°‹','explore.all':'å…¨éƒ¨','explore.games':'éŠæˆ²','explore.music':'éŸ³æ¨‚','explore.study':'å­¸ç¿’','explore.tech':'ç§‘æŠ€','explore.art':'è—è¡“',
      'find.eyebrow':'ç¤¾ç¾¤','find.title':'å°‹æ‰¾å¥½å‹','find.subtitle':'ä¸€å€‹èªè­˜å¿—åŒé“åˆæœ‹å‹çš„ç¤¾ç¾¤ä½ˆå‘Šæ¬„ã€‚æ¯å€‹å¸³è™Ÿä¸€æ¬¡åªèƒ½ä¿ç•™ä¸€å‰‡æœ‰æ•ˆè²¼æ–‡ã€‚','find.create':'+ å»ºç«‹æˆ‘çš„è²¼æ–‡','find.filter':'ä¾èˆˆè¶£ã€éŠæˆ²æˆ–åç¨±ç¯©é¸...','find.anyLang':'ä»»ä½•èªžè¨€','find.anyGame':'ä»»ä½•éŠæˆ²','find.yourPost':'ä½ çš„è²¼æ–‡','find.yourPostDesc':'åªä¿ç•™ä¸€å‰‡æœ‰æ•ˆè²¼æ–‡ã€‚ä½ å¯ä»¥éš¨æ™‚åˆªé™¤ä¸¦é‡æ–°å»ºç«‹ã€‚','find.safety':'å®‰å…¨èˆ‡éš±ç§','find.s1':'ä¸€éµæª¢èˆ‰èˆ‡å°éŽ–ã€‚','find.s2':'å¹´é½¡ç‚ºé¸å¡«ï¼Œé è¨­ä¸å…¬é–‹ã€‚','find.s3':'ååžƒåœ¾éŽæ¿¾èˆ‡ä¸»å‹•å¯©æ ¸ã€‚','find.s4':'ä½ å¯ä»¥æŽ§åˆ¶èª°èƒ½æ–°å¢žä½ ã€‚','find.reco':'ç‚ºä½ æŽ¨è–¦','find.noPost':'ä½ é‚„æ²’æœ‰æœ‰æ•ˆè²¼æ–‡ã€‚','find.delete':'åˆªé™¤','find.visit':'æŸ¥çœ‹å€‹äººæª”æ¡ˆ','find.add':'æ–°å¢ž','find.report':'æª¢èˆ‰',
      'notif.title':'é€šçŸ¥','notif.subtitle':'æåŠã€å›žè¦†ã€æ´»å‹•èˆ‡é‡è¦å‹•æ…‹â€”â€”ç›¡åœ¨ä¸€è™•ã€‚','notif.all':'å…¨éƒ¨','notif.mentions':'æåŠ','notif.friends':'å¥½å‹','notif.servers':'ä¼ºæœå™¨',
      'act.title':'æ´»å‹•','act.subtitle':'èˆ‡æœ‹å‹ä¸€èµ·è§€çœ‹ã€éŠæˆ²ã€è½éŸ³æ¨‚å’ŒåƒåŠ æ´»å‹•â€”â€”å°±åœ¨ TucanCord å…§ã€‚','act.open':'é–‹å•Ÿ','act.activeNow':'å¥½å‹å³æ™‚å‹•æ…‹',
      'free.title':'ä¸€åˆ‡ã€‚å…è²»ã€‚äººäººå¯ç”¨ã€‚','free.subtitle':'TucanCord æ²’æœ‰ Nitroã€Premiumã€VIP æˆ–è¨‚é–±ã€‚å…¶ä»–æ‡‰ç”¨éŽ–åœ¨ä»˜è²»ç‰†å¾Œçš„åŠŸèƒ½ï¼Œåœ¨é€™è£¡å…¨éƒ¨å…è²»ã€‚',
      'music.title':'TucanCord Music','music.searchPh':'æœå°‹ YouTube æˆ–è²¼ä¸Šé€£çµ...','music.play':'æ’­æ”¾','music.nothing':'ç›®å‰æ²’æœ‰æ’­æ”¾å…§å®¹','music.queue':'ä½‡åˆ—','music.playlists':'æ’­æ”¾æ¸…å–®',
      'settings.search':'æœå°‹è¨­å®š','settings.group.user':'ä½¿ç”¨è€…è¨­å®š','settings.group.privacy':'éš±ç§èˆ‡å®‰å…¨','settings.group.app':'æ‡‰ç”¨ç¨‹å¼','settings.group.server':'ä¼ºæœå™¨ï¼ˆç®¡ç†å“¡ï¼‰','settings.group.help':'èªªæ˜Ž',
      'settings.account':'æˆ‘çš„å¸³è™Ÿ','settings.profile':'æˆ‘çš„å€‹äººæª”æ¡ˆ','settings.personalization':'å€‹äººåŒ–','settings.appearance':'ä¸»é¡Œèˆ‡å¤–è§€','settings.notifications':'é€šçŸ¥','settings.sounds':'éŸ³æ•ˆ','settings.accessibility':'ç„¡éšœç¤™','settings.language':'èªžè¨€','settings.privacy':'éš±ç§','settings.security':'å®‰å…¨','settings.connections':'é€£çµ','settings.friends':'å¥½å‹','settings.voice':'èªžéŸ³èˆ‡è¦–è¨Š','settings.chat':'è¨Šæ¯èˆ‡æª”æ¡ˆ','settings.keybinds':'å¿«é€Ÿéµ','settings.advanced':'é€²éšŽå·¥å…·','settings.srvOverview':'ç¸½è¦½','settings.srvRoles':'èº«åˆ†çµ„èˆ‡è‡ªå‹•åŒ–','settings.srvModeration':'ç®¡ç†èˆ‡å®‰å…¨','settings.srvLogs':'ç¨½æ ¸æ—¥èªŒ','settings.srvWelcome':'æ­¡è¿Žèˆ‡é©—è­‰','settings.srvAutomations':'è‡ªå‹•åŒ–','settings.srvCommunity':'ç¤¾ç¾¤ï¼ˆå®¢æœå–®ã€å»ºè­°ã€æ´»å‹•ï¼‰','settings.whatsnew':'TucanCord æ–°åŠŸèƒ½','settings.about':'é—œæ–¼ TucanCord','settings.logout':'ç™»å‡º',
      'common.save':'å„²å­˜','common.cancel':'å–æ¶ˆ','common.edit':'ç·¨è¼¯','common.delete':'åˆªé™¤','common.create':'å»ºç«‹','common.close':'é—œé–‰','msg.translate':'ç¿»è­¯','msg.reply':'å›žè¦†','msg.pin':'é‡˜é¸','msg.copy':'è¤‡è£½æ–‡å­—'
    }
  });

  Object.assign(I18N, {
    'tr': { ...EN, 'login.tagline':'Topluluk uygulamalarÄ±nda sevdiÄŸin her ÅŸey â€” daha fazla Ã¶zgÃ¼rlÃ¼k, daha fazla kiÅŸiselleÅŸtirme ve sÄ±fÄ±r Ã¶deme duvarÄ±.','login.welcome':'Tekrar hoÅŸ geldin!','login.welcomeSub':'Seni tekrar gÃ¶rmek harika!','login.email':'E-POSTA VEYA TELEFON NUMARASI','login.password':'ÅžÄ°FRE','login.forgot':'Åžifreni mi unuttun?','login.enter':'GiriÅŸ Yap','login.needAccount':'HesabÄ±n yok mu?','login.register':'Kaydol','login.langNote':'TÃ¼m arayÃ¼z anÄ±nda deÄŸiÅŸir. Dili daha sonra Ayarlar\'dan deÄŸiÅŸtirebilirsin.','guide.eyebrow':'Ä°LK ADIMLAR','guide.title':'TucanCord\'a hoÅŸ geldin!','guide.subtitle':'TucanCord\'u farklÄ± yapan Ã¶zellikleri keÅŸfet. GiriÅŸ yaptÄ±ktan sonra doÄŸrudan gitmek iÃ§in bir Ã¶ÄŸeye tÄ±kla.','guide.footer':'Bu rehberi daha sonra <strong>Ayarlar &gt; YardÄ±m &gt; TucanCord Yenilikleri</strong> bÃ¶lÃ¼mÃ¼nde tekrar gÃ¶rebilirsin. Zorunlu deÄŸil.','guide.go':'Git â†’','nav.friends':'ArkadaÅŸlar','nav.premiumFree':'Her ÅŸey Ã¼cretsiz','nav.shop':'Tema maÄŸazasÄ±','sidebar.search':'Sohbet bul veya baÅŸlat','sidebar.dmTitle':'Ã–ZEL MESAJLAR','status.online':'Ã‡evrimiÃ§i','status.idle':'BoÅŸta','status.dnd':'RahatsÄ±z Etmeyin','status.offline':'Ã‡evrimdÄ±ÅŸÄ±','top.search':'Ara','chat.placeholder':'#{channel} kanalÄ±na mesaj gÃ¶nder','chat.hint':'Ä°pucu: 500 MB\'a kadar dosya yÃ¼klemek iÃ§in + dÃ¼ÄŸmesini kullan. Her ÅŸey Ã¼cretsiz, Nitro yok.','explore.title':'SunucularÄ± keÅŸfet','explore.subtitle':'Harika topluluklar bul. Ã–deme duvarÄ± yok, yapay sÄ±nÄ±r yok.','explore.search':'TopluluklarÄ± keÅŸfet','explore.searchBtn':'Ara','explore.all':'TÃ¼mÃ¼','explore.games':'Oyunlar','explore.music':'MÃ¼zik','explore.study':'EÄŸitim','explore.tech':'Teknoloji','explore.art':'Sanat','find.eyebrow':'TOPLULUK','find.title':'ArkadaÅŸ bul','find.subtitle':'Ortak ilgi alanlarÄ±na sahip insanlarla tanÄ±ÅŸmak iÃ§in bir topluluk panosu. Her hesap aynÄ± anda tek bir aktif gÃ¶nderi bulundurabilir.','find.create':'+ GÃ¶nderimi oluÅŸtur','find.filter':'Ä°lgi alanÄ±, oyun veya ada gÃ¶re filtrele...','find.anyLang':'Herhangi bir dil','find.anyGame':'Herhangi bir oyun','find.yourPost':'GÃ¶nderin','find.yourPostDesc':'YalnÄ±zca bir aktif gÃ¶nderi tut. Ä°stediÄŸinde silip yenisini oluÅŸturabilirsin.','find.safety':'GÃ¼venlik ve gizlilik','find.s1':'Tek tÄ±kla bildir ve engelle.','find.s2':'YaÅŸ isteÄŸe baÄŸlÄ±dÄ±r ve varsayÄ±lan olarak herkese aÃ§Ä±k deÄŸildir.','find.s3':'Spam filtreleri ve aktif moderasyon.','find.s4':'Seni kimin ekleyebileceÄŸini sen kontrol edersin.','find.reco':'Senin iÃ§in Ã¶neriler','find.noPost':'HenÃ¼z aktif bir gÃ¶nderin yok.','find.delete':'Sil','find.visit':'Profili gÃ¶r','find.add':'Ekle','find.report':'Bildir','notif.title':'Bildirimler','notif.subtitle':'Bahsetmeler, yanÄ±tlar, etkinlikler ve Ã¶nemli hareketler â€” hepsi tek yerde.','notif.all':'TÃ¼mÃ¼','notif.mentions':'Bahsetmeler','notif.friends':'ArkadaÅŸlar','notif.servers':'Sunucular','act.title':'Etkinlikler','act.subtitle':'ArkadaÅŸlarÄ±nla izle, oyna, mÃ¼zik dinle ve etkinliklere katÄ±l â€” TucanCord iÃ§inde.','act.open':'AÃ§','act.activeNow':'ArkadaÅŸlarÄ±n gerÃ§ek zamanlÄ± etkinliÄŸi','free.title':'Her ÅŸey. Ãœcretsiz. Herkes iÃ§in.','free.subtitle':'TucanCord\'da Nitro, Premium, VIP veya abonelik yok. DiÄŸer uygulamalarÄ±n parayla kilitlediÄŸi her ÅŸey zaten senin â€” Ã¼cretsiz, sonsuza kadar.','music.title':'TucanCord Music','music.searchPh':'YouTube\'da ara veya baÄŸlantÄ± yapÄ±ÅŸtÄ±r...','music.play':'Ã‡al','music.nothing':'Ã‡alan bir ÅŸey yok','music.queue':'SÄ±ra','music.playlists':'Ã‡alma listeleri','settings.search':'Ayar ara','settings.group.user':'KULLANICI AYARLARI','settings.group.privacy':'GÄ°ZLÄ°LÄ°K VE GÃœVENLÄ°K','settings.group.app':'UYGULAMA','settings.group.server':'SUNUCU (YÃ–NETÄ°CÄ°)','settings.group.help':'YARDIM','settings.account':'HesabÄ±m','settings.profile':'Profilim','settings.personalization':'KiÅŸiselleÅŸtirme','settings.appearance':'Temalar ve gÃ¶rÃ¼nÃ¼m','settings.notifications':'Bildirimler','settings.sounds':'Sesler','settings.accessibility':'EriÅŸilebilirlik','settings.language':'Dil','settings.privacy':'Gizlilik','settings.security':'GÃ¼venlik','settings.connections':'BaÄŸlantÄ±lar','settings.friends':'ArkadaÅŸlar','settings.voice':'Ses ve video','settings.chat':'Mesajlar ve dosyalar','settings.keybinds':'KÄ±sayollar','settings.advanced':'GeliÅŸmiÅŸ araÃ§lar','settings.srvOverview':'Genel bakÄ±ÅŸ','settings.srvRoles':'Roller ve otomasyon','settings.srvModeration':'Moderasyon ve gÃ¼venlik','settings.srvLogs':'Denetim kaydÄ±','settings.srvWelcome':'KarÅŸÄ±lama ve doÄŸrulama','settings.srvAutomations':'Otomasyonlar','settings.srvCommunity':'Topluluk (ticket, Ã¶neri, etkinlik)','settings.whatsnew':'TucanCord Yenilikleri','settings.about':'TucanCord HakkÄ±nda','settings.logout':'Ã‡Ä±kÄ±ÅŸ yap','common.save':'Kaydet','common.cancel':'Ä°ptal','common.edit':'DÃ¼zenle','common.delete':'Sil','common.create':'OluÅŸtur','common.close':'Kapat','msg.translate':'Ã‡evir','msg.reply':'YanÄ±tla','msg.pin':'Sabitle','msg.copy':'Metni kopyala' },
    'pl': { ...EN, 'login.tagline':'Wszystko, co kochasz w aplikacjach spoÅ‚ecznoÅ›ciowych â€” wiÄ™cej wolnoÅ›ci, wiÄ™cej personalizacji i zero paywalla.','login.welcome':'Witaj ponownie!','login.welcomeSub':'Cieszymy siÄ™, Å¼e znowu jesteÅ›!','login.email':'E-MAIL LUB NUMER TELEFONU','login.password':'HASÅO','login.forgot':'Nie pamiÄ™tasz hasÅ‚a?','login.enter':'Zaloguj siÄ™','login.needAccount':'Potrzebujesz konta?','login.register':'Zarejestruj siÄ™','login.langNote':'CaÅ‚y interfejs zmienia siÄ™ natychmiast. JÄ™zyk moÅ¼esz zmieniÄ‡ pÃ³Åºniej w Ustawieniach.','guide.eyebrow':'PIERWSZE KROKI','guide.title':'Witaj w TucanCord!','guide.subtitle':'Poznaj to, co wyrÃ³Å¼nia TucanCord. Kliknij element, aby przejÅ›Ä‡ do niego po zalogowaniu.','guide.footer':'MoÅ¼esz wrÃ³ciÄ‡ do tego przewodnika pÃ³Åºniej w <strong>Ustawienia &gt; Pomoc &gt; Co nowego w TucanCord</strong>. Nic nie jest obowiÄ…zkowe.','guide.go':'PrzejdÅº â†’','nav.friends':'Znajomi','nav.premiumFree':'Wszystko za darmo','nav.shop':'Sklep z motywami','sidebar.search':'ZnajdÅº lub rozpocznij rozmowÄ™','sidebar.dmTitle':'WIADOMOÅšCI PRYWATNE','status.online':'Online','status.idle':'Zaraz wracam','status.dnd':'Nie przeszkadzaÄ‡','status.offline':'Offline','top.search':'Szukaj','chat.placeholder':'Napisz na #{channel}','chat.hint':'WskazÃ³wka: uÅ¼yj przycisku +, aby wysyÅ‚aÄ‡ pliki do 500 MB. Wszystko za darmo, bez Nitro.','explore.title':'Odkrywaj serwery','explore.searchBtn':'Szukaj','explore.all':'Wszystkie','explore.games':'Gry','explore.music':'Muzyka','explore.study':'Nauka','explore.tech':'Technologia','explore.art':'Sztuka','find.title':'Szukaj znajomych','find.create':'+ UtwÃ³rz mÃ³j post','find.delete':'UsuÅ„','find.visit':'Zobacz profil','find.add':'Dodaj','find.report':'ZgÅ‚oÅ›','notif.title':'Powiadomienia','notif.all':'Wszystkie','notif.mentions':'Wzmianki','notif.friends':'Znajomi','notif.servers':'Serwery','act.title':'AktywnoÅ›ci','act.open':'OtwÃ³rz','free.title':'Wszystko. Za darmo. Dla wszystkich.','music.play':'OdtwÃ³rz','music.queue':'Kolejka','music.playlists':'Playlisty','settings.search':'Szukaj ustawienia','settings.account':'Moje konto','settings.profile':'MÃ³j profil','settings.personalization':'Personalizacja','settings.appearance':'Motywy i wyglÄ…d','settings.notifications':'Powiadomienia','settings.sounds':'DÅºwiÄ™ki','settings.accessibility':'DostÄ™pnoÅ›Ä‡','settings.language':'JÄ™zyk','settings.privacy':'PrywatnoÅ›Ä‡','settings.security':'BezpieczeÅ„stwo','settings.connections':'PoÅ‚Ä…czenia','settings.friends':'Znajomi','settings.voice':'GÅ‚os i wideo','settings.chat':'WiadomoÅ›ci i pliki','settings.keybinds':'SkrÃ³ty klawiszowe','settings.advanced':'NarzÄ™dzia zaawansowane','settings.srvLogs':'Dziennik audytu','settings.whatsnew':'Co nowego w TucanCord','settings.about':'O TucanCord','settings.logout':'Wyloguj','common.save':'Zapisz','common.cancel':'Anuluj','common.edit':'Edytuj','common.delete':'UsuÅ„','common.create':'UtwÃ³rz','common.close':'Zamknij','msg.translate':'PrzetÅ‚umacz','msg.reply':'Odpowiedz','msg.pin':'Przypnij','msg.copy':'Kopiuj tekst' },
    'nl': { ...EN, 'login.tagline':'Alles wat je leuk vindt aan community-apps â€” met meer vrijheid, meer personalisatie en geen paywall.','login.welcome':'Welkom terug!','login.welcomeSub':'Wat fijn je weer te zien!','login.email':'E-MAIL OF TELEFOONNUMMER','login.password':'WACHTWOORD','login.forgot':'Wachtwoord vergeten?','login.enter':'Inloggen','login.needAccount':'Account nodig?','login.register':'Registreren','login.langNote':'De hele interface verandert direct. Je kunt de taal later wijzigen in Instellingen.','guide.eyebrow':'EERSTE STAPPEN','guide.title':'Welkom bij TucanCord!','guide.subtitle':'Ontdek wat TucanCord anders maakt. Klik op een item om er direct naartoe te gaan na het inloggen.','guide.go':'Ga naar â†’','nav.friends':'Vrienden','nav.premiumFree':'Alles gratis','nav.shop':'Themawinkel','sidebar.search':'Zoek of start een gesprek','sidebar.dmTitle':'DIRECTE BERICHTEN','status.online':'Online','status.idle':'Afwezig','status.dnd':'Niet storen','status.offline':'Offline','top.search':'Zoeken','chat.placeholder':'Bericht sturen in #{channel}','chat.hint':'Tip: gebruik de + knop om bestanden tot 500 MB te uploaden. Alles gratis, geen Nitro.','explore.title':'Servers verkennen','explore.searchBtn':'Zoeken','explore.all':'Alles','explore.games':'Games','explore.music':'Muziek','explore.study':'Studie','explore.tech':'Tech','explore.art':'Kunst','find.title':'Vrienden zoeken','find.create':'+ Mijn bericht maken','find.delete':'Verwijderen','find.visit':'Profiel bekijken','find.add':'Toevoegen','find.report':'Melden','notif.title':'Meldingen','notif.all':'Alle','notif.mentions':'Vermeldingen','notif.friends':'Vrienden','notif.servers':'Servers','act.title':'Activiteiten','act.open':'Openen','free.title':'Alles. Gratis. Voor iedereen.','music.play':'Afspelen','music.queue':'Wachtrij','music.playlists':'Afspeellijsten','settings.search':'Instelling zoeken','settings.account':'Mijn account','settings.profile':'Mijn profiel','settings.personalization':'Personalisatie','settings.appearance':'Themaâ€™s en uiterlijk','settings.notifications':'Meldingen','settings.sounds':'Geluiden','settings.accessibility':'Toegankelijkheid','settings.language':'Taal','settings.privacy':'Privacy','settings.security':'Beveiliging','settings.connections':'Verbindingen','settings.friends':'Vrienden','settings.voice':'Spraak en video','settings.chat':'Berichten en bestanden','settings.keybinds':'Sneltoetsen','settings.advanced':'Geavanceerde tools','settings.srvLogs':'Auditlogboek','settings.whatsnew':'Wat is nieuw in TucanCord','settings.about':'Over TucanCord','settings.logout':'Uitloggen','common.save':'Opslaan','common.cancel':'Annuleren','common.edit':'Bewerken','common.delete':'Verwijderen','common.create':'Maken','common.close':'Sluiten','msg.translate':'Vertalen','msg.reply':'Beantwoorden','msg.pin':'Vastpinnen','msg.copy':'Tekst kopiÃ«ren' },
    'uk': { ...EN, 'login.tagline':'Ð£ÑÐµ, Ñ‰Ð¾ Ð²Ð¸ Ð»ÑŽÐ±Ð¸Ñ‚Ðµ Ð² Ð·Ð°ÑÑ‚Ð¾ÑÑƒÐ½ÐºÐ°Ñ… Ð´Ð»Ñ ÑÐ¿Ñ–Ð»ÑŒÐ½Ð¾Ñ‚ â€” Ð±Ñ–Ð»ÑŒÑˆÐµ ÑÐ²Ð¾Ð±Ð¾Ð´Ð¸, Ð±Ñ–Ð»ÑŒÑˆÐµ Ð½Ð°Ð»Ð°ÑˆÑ‚ÑƒÐ²Ð°Ð½ÑŒ Ñ– Ð¶Ð¾Ð´Ð½Ð¸Ñ… Ð¿Ð»Ð°Ñ‚Ð½Ð¸Ñ… ÑÑ‚Ñ–Ð½.','login.welcome':'Ð— Ð¿Ð¾Ð²ÐµÑ€Ð½ÐµÐ½Ð½ÑÐ¼!','login.welcomeSub':'ÐœÐ¸ Ð´ÑƒÐ¶Ðµ Ñ€Ð°Ð´Ñ– Ð²Ð°Ñ Ð±Ð°Ñ‡Ð¸Ñ‚Ð¸!','login.email':'Ð•Ð›. ÐŸÐžÐ¨Ð¢Ð ÐÐ‘Ðž Ð¢Ð•Ð›Ð•Ð¤ÐžÐ','login.password':'ÐŸÐÐ ÐžÐ›Ð¬','login.forgot':'Ð—Ð°Ð±ÑƒÐ»Ð¸ Ð¿Ð°Ñ€Ð¾Ð»ÑŒ?','login.enter':'Ð£Ð²Ñ–Ð¹Ñ‚Ð¸','login.needAccount':'ÐŸÐ¾Ñ‚Ñ€Ñ–Ð±ÐµÐ½ Ð°ÐºÐ°ÑƒÐ½Ñ‚?','login.register':'Ð—Ð°Ñ€ÐµÑ”ÑÑ‚Ñ€ÑƒÐ²Ð°Ñ‚Ð¸ÑÑ','login.langNote':'Ð£Ð²ÐµÑÑŒ Ñ–Ð½Ñ‚ÐµÑ€Ñ„ÐµÐ¹Ñ Ð·Ð¼Ñ–Ð½ÑŽÑ”Ñ‚ÑŒÑÑ Ð¼Ð¸Ñ‚Ñ‚Ñ”Ð²Ð¾. ÐœÐ¾Ð²Ñƒ Ð¼Ð¾Ð¶Ð½Ð° Ð·Ð¼Ñ–Ð½Ð¸Ñ‚Ð¸ Ð¿Ñ–Ð·Ð½Ñ–ÑˆÐµ Ð² Ð½Ð°Ð»Ð°ÑˆÑ‚ÑƒÐ²Ð°Ð½Ð½ÑÑ….','guide.eyebrow':'ÐŸÐ•Ð Ð¨Ð† ÐšÐ ÐžÐšÐ˜','guide.title':'Ð›Ð°ÑÐºÐ°Ð²Ð¾ Ð¿Ñ€Ð¾ÑÐ¸Ð¼Ð¾ Ð´Ð¾ TucanCord!','guide.subtitle':'Ð”Ñ–Ð·Ð½Ð°Ð¹Ñ‚ÐµÑÑ, Ñ‡Ð¸Ð¼ TucanCord Ð²Ñ–Ð´Ñ€Ñ–Ð·Ð½ÑÑ”Ñ‚ÑŒÑÑ. ÐÐ°Ñ‚Ð¸ÑÐ½Ñ–Ñ‚ÑŒ Ð½Ð° Ð¿ÑƒÐ½ÐºÑ‚, Ñ‰Ð¾Ð± Ð¿ÐµÑ€ÐµÐ¹Ñ‚Ð¸ Ð´Ð¾ Ð½ÑŒÐ¾Ð³Ð¾ Ð¿Ñ–ÑÐ»Ñ Ð²Ñ…Ð¾Ð´Ñƒ.','guide.go':'ÐŸÐµÑ€ÐµÐ¹Ñ‚Ð¸ â†’','nav.friends':'Ð”Ñ€ÑƒÐ·Ñ–','nav.premiumFree':'Ð£ÑÐµ Ð±ÐµÐ·ÐºÐ¾ÑˆÑ‚Ð¾Ð²Ð½Ð¾','nav.shop':'ÐœÐ°Ð³Ð°Ð·Ð¸Ð½ Ñ‚ÐµÐ¼','sidebar.search':'Ð—Ð½Ð°Ð¹Ñ‚Ð¸ Ð°Ð±Ð¾ Ð¿Ð¾Ñ‡Ð°Ñ‚Ð¸ Ñ€Ð¾Ð·Ð¼Ð¾Ð²Ñƒ','sidebar.dmTitle':'ÐžÐ¡ÐžÐ‘Ð˜Ð¡Ð¢Ð† ÐŸÐžÐ’Ð†Ð”ÐžÐœÐ›Ð•ÐÐÐ¯','status.online':'Ð£ Ð¼ÐµÑ€ÐµÐ¶Ñ–','status.idle':'Ð’Ñ–Ð´Ñ–Ð¹ÑˆÐ¾Ð²','status.dnd':'ÐÐµ Ñ‚ÑƒÑ€Ð±ÑƒÐ²Ð°Ñ‚Ð¸','status.offline':'ÐÐµ Ð² Ð¼ÐµÑ€ÐµÐ¶Ñ–','top.search':'ÐŸÐ¾ÑˆÑƒÐº','chat.placeholder':'ÐÐ°Ð¿Ð¸ÑÐ°Ñ‚Ð¸ Ð² #{channel}','explore.title':'Ð”Ð¾ÑÐ»Ñ–Ð´Ð¸Ñ‚Ð¸ ÑÐµÑ€Ð²ÐµÑ€Ð¸','explore.searchBtn':'ÐŸÐ¾ÑˆÑƒÐº','explore.all':'Ð£ÑÑ–','explore.games':'Ð†Ð³Ñ€Ð¸','explore.music':'ÐœÑƒÐ·Ð¸ÐºÐ°','explore.study':'ÐÐ°Ð²Ñ‡Ð°Ð½Ð½Ñ','explore.tech':'Ð¢ÐµÑ…Ð½Ð¾Ð»Ð¾Ð³Ñ–Ñ—','explore.art':'ÐœÐ¸ÑÑ‚ÐµÑ†Ñ‚Ð²Ð¾','find.title':'Ð—Ð½Ð°Ð¹Ñ‚Ð¸ Ð´Ñ€ÑƒÐ·Ñ–Ð²','find.create':'+ Ð¡Ñ‚Ð²Ð¾Ñ€Ð¸Ñ‚Ð¸ Ð¿ÑƒÐ±Ð»Ñ–ÐºÐ°Ñ†Ñ–ÑŽ','find.delete':'Ð’Ð¸Ð´Ð°Ð»Ð¸Ñ‚Ð¸','find.visit':'ÐŸÑ€Ð¾Ñ„Ñ–Ð»ÑŒ','find.add':'Ð”Ð¾Ð´Ð°Ñ‚Ð¸','find.report':'ÐŸÐ¾ÑÐºÐ°Ñ€Ð¶Ð¸Ñ‚Ð¸ÑÑŒ','notif.title':'Ð¡Ð¿Ð¾Ð²Ñ–Ñ‰ÐµÐ½Ð½Ñ','act.title':'ÐÐºÑ‚Ð¸Ð²Ð½Ð¾ÑÑ‚Ñ–','act.open':'Ð’Ñ–Ð´ÐºÑ€Ð¸Ñ‚Ð¸','free.title':'Ð£ÑÐµ. Ð‘ÐµÐ·ÐºÐ¾ÑˆÑ‚Ð¾Ð²Ð½Ð¾. Ð”Ð»Ñ Ð²ÑÑ–Ñ….','music.play':'Ð“Ñ€Ð°Ñ‚Ð¸','music.queue':'Ð§ÐµÑ€Ð³Ð°','music.playlists':'ÐŸÐ»ÐµÐ¹Ð»Ð¸ÑÑ‚Ð¸','settings.search':'ÐŸÐ¾ÑˆÑƒÐº Ð½Ð°Ð»Ð°ÑˆÑ‚ÑƒÐ²Ð°Ð½Ð½Ñ','settings.account':'ÐœÑ–Ð¹ Ð°ÐºÐ°ÑƒÐ½Ñ‚','settings.profile':'ÐœÑ–Ð¹ Ð¿Ñ€Ð¾Ñ„Ñ–Ð»ÑŒ','settings.personalization':'ÐŸÐµÑ€ÑÐ¾Ð½Ð°Ð»Ñ–Ð·Ð°Ñ†Ñ–Ñ','settings.appearance':'Ð¢ÐµÐ¼Ð¸ Ñ‚Ð° Ð²Ð¸Ð³Ð»ÑÐ´','settings.language':'ÐœÐ¾Ð²Ð°','settings.privacy':'ÐšÐ¾Ð½Ñ„Ñ–Ð´ÐµÐ½Ñ†Ñ–Ð¹Ð½Ñ–ÑÑ‚ÑŒ','settings.security':'Ð‘ÐµÐ·Ð¿ÐµÐºÐ°','settings.logout':'Ð’Ð¸Ð¹Ñ‚Ð¸','common.save':'Ð—Ð±ÐµÑ€ÐµÐ³Ñ‚Ð¸','common.cancel':'Ð¡ÐºÐ°ÑÑƒÐ²Ð°Ñ‚Ð¸','common.edit':'Ð ÐµÐ´Ð°Ð³ÑƒÐ²Ð°Ñ‚Ð¸','common.delete':'Ð’Ð¸Ð´Ð°Ð»Ð¸Ñ‚Ð¸','common.create':'Ð¡Ñ‚Ð²Ð¾Ñ€Ð¸Ñ‚Ð¸','msg.translate':'ÐŸÐµÑ€ÐµÐºÐ»Ð°ÑÑ‚Ð¸','msg.reply':'Ð’Ñ–Ð´Ð¿Ð¾Ð²Ñ–ÑÑ‚Ð¸','msg.pin':'Ð—Ð°ÐºÑ€Ñ–Ð¿Ð¸Ñ‚Ð¸','msg.copy':'ÐšÐ¾Ð¿Ñ–ÑŽÐ²Ð°Ñ‚Ð¸ Ñ‚ÐµÐºÑÑ‚' },
    'ar': { ...EN, 'login.tagline':'ÙƒÙ„ Ù…Ø§ ØªØ­Ø¨Ù‡ ÙÙŠ ØªØ·Ø¨ÙŠÙ‚Ø§Øª Ø§Ù„Ù…Ø¬ØªÙ…Ø¹Ø§Øª â€” Ù…Ø¹ Ø­Ø±ÙŠØ© Ø£ÙƒØ¨Ø± ÙˆØªØ®ØµÙŠØµ Ø£ÙƒØ¨Ø± ÙˆØ¨Ø¯ÙˆÙ† Ø¬Ø¯Ø§Ø± Ø¯ÙØ¹.','login.welcome':'Ù…Ø±Ø­Ø¨Ù‹Ø§ Ø¨Ø¹ÙˆØ¯ØªÙƒ!','login.welcomeSub':'ÙŠØ³Ø¹Ø¯Ù†Ø§ Ø±Ø¤ÙŠØªÙƒ Ù…Ø±Ø© Ø£Ø®Ø±Ù‰!','login.email':'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ Ø£Ùˆ Ø±Ù‚Ù… Ø§Ù„Ù‡Ø§ØªÙ','login.password':'ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±','login.forgot':'Ù‡Ù„ Ù†Ø³ÙŠØª ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±ØŸ','login.enter':'ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„','login.needAccount':'ØªØ­ØªØ§Ø¬ Ø¥Ù„Ù‰ Ø­Ø³Ø§Ø¨ØŸ','login.register':'Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨','login.langNote':'ØªØªØºÙŠØ± Ø§Ù„ÙˆØ§Ø¬Ù‡Ø© Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ ÙÙˆØ±Ù‹Ø§. ÙŠÙ…ÙƒÙ†Ùƒ ØªØºÙŠÙŠØ± Ø§Ù„Ù„ØºØ© Ù„Ø§Ø­Ù‚Ù‹Ø§ Ù…Ù† Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª.','guide.eyebrow':'Ø§Ù„Ø®Ø·ÙˆØ§Øª Ø§Ù„Ø£ÙˆÙ„Ù‰','guide.title':'Ù…Ø±Ø­Ø¨Ù‹Ø§ Ø¨Ùƒ ÙÙŠ TucanCord!','guide.subtitle':'Ø§ÙƒØªØ´Ù Ù…Ø§ Ø§Ù„Ø°ÙŠ ÙŠØ¬Ø¹Ù„ TucanCord Ù…Ø®ØªÙ„ÙÙ‹Ø§. Ø§Ù†Ù‚Ø± Ø¹Ù„Ù‰ Ø¹Ù†ØµØ± Ù„Ù„Ø§Ù†ØªÙ‚Ø§Ù„ Ø¥Ù„ÙŠÙ‡ Ù…Ø¨Ø§Ø´Ø±Ø© Ø¨Ø¹Ø¯ Ø§Ù„Ø¯Ø®ÙˆÙ„.','guide.go':'Ø§Ø°Ù‡Ø¨ â†’','nav.friends':'Ø§Ù„Ø£ØµØ¯Ù‚Ø§Ø¡','nav.premiumFree':'ÙƒÙ„ Ø´ÙŠØ¡ Ù…Ø¬Ø§Ù†ÙŠ','nav.shop':'Ù…ØªØ¬Ø± Ø§Ù„Ø³Ù…Ø§Øª','sidebar.search':'Ø§Ø¨Ø­Ø« Ø£Ùˆ Ø§Ø¨Ø¯Ø£ Ù…Ø­Ø§Ø¯Ø«Ø©','sidebar.dmTitle':'Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ Ø§Ù„Ù…Ø¨Ø§Ø´Ø±Ø©','status.online':'Ù…ØªØµÙ„','status.idle':'Ø®Ø§Ù…Ù„','status.dnd':'Ø¹Ø¯Ù… Ø§Ù„Ø¥Ø²Ø¹Ø§Ø¬','status.offline':'ØºÙŠØ± Ù…ØªØµÙ„','top.search':'Ø¨Ø­Ø«','chat.placeholder':'Ù…Ø±Ø§Ø³Ù„Ø© #{channel}','explore.title':'Ø§Ø³ØªÙƒØ´Ù Ø§Ù„Ø®ÙˆØ§Ø¯Ù…','explore.searchBtn':'Ø¨Ø­Ø«','explore.all':'Ø§Ù„ÙƒÙ„','explore.games':'Ø£Ù„Ø¹Ø§Ø¨','explore.music':'Ù…ÙˆØ³ÙŠÙ‚Ù‰','explore.study':'Ø¯Ø±Ø§Ø³Ø©','explore.tech':'ØªÙ‚Ù†ÙŠØ©','explore.art':'ÙÙ†','find.title':'Ø§Ø¨Ø­Ø« Ø¹Ù† Ø£ØµØ¯Ù‚Ø§Ø¡','find.create':'+ Ø¥Ù†Ø´Ø§Ø¡ Ù…Ù†Ø´ÙˆØ±ÙŠ','find.delete':'Ø­Ø°Ù','find.visit':'Ø¹Ø±Ø¶ Ø§Ù„Ù…Ù„Ù','find.add':'Ø¥Ø¶Ø§ÙØ©','find.report':'Ø¥Ø¨Ù„Ø§Øº','notif.title':'Ø§Ù„Ø¥Ø´Ø¹Ø§Ø±Ø§Øª','notif.all':'Ø§Ù„ÙƒÙ„','notif.mentions':'Ø§Ù„Ø¥Ø´Ø§Ø±Ø§Øª','notif.friends':'Ø§Ù„Ø£ØµØ¯Ù‚Ø§Ø¡','notif.servers':'Ø§Ù„Ø®ÙˆØ§Ø¯Ù…','act.title':'Ø§Ù„Ø£Ù†Ø´Ø·Ø©','act.open':'ÙØªØ­','free.title':'ÙƒÙ„ Ø´ÙŠØ¡. Ù…Ø¬Ø§Ù†ÙŠ. Ù„Ù„Ø¬Ù…ÙŠØ¹.','music.play':'ØªØ´ØºÙŠÙ„','music.queue':'Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø±','music.playlists':'Ù‚ÙˆØ§Ø¦Ù… Ø§Ù„ØªØ´ØºÙŠÙ„','settings.search':'Ø§Ø¨Ø­Ø« ÙÙŠ Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª','settings.account':'Ø­Ø³Ø§Ø¨ÙŠ','settings.profile':'Ù…Ù„ÙÙŠ Ø§Ù„Ø´Ø®ØµÙŠ','settings.personalization':'Ø§Ù„ØªØ®ØµÙŠØµ','settings.appearance':'Ø§Ù„Ø³Ù…Ø§Øª ÙˆØ§Ù„Ù…Ø¸Ù‡Ø±','settings.language':'Ø§Ù„Ù„ØºØ©','settings.privacy':'Ø§Ù„Ø®ØµÙˆØµÙŠØ©','settings.security':'Ø§Ù„Ø£Ù…Ø§Ù†','settings.logout':'ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø®Ø±ÙˆØ¬','common.save':'Ø­ÙØ¸','common.cancel':'Ø¥Ù„ØºØ§Ø¡','common.edit':'ØªØ¹Ø¯ÙŠÙ„','common.delete':'Ø­Ø°Ù','common.create':'Ø¥Ù†Ø´Ø§Ø¡','msg.translate':'ØªØ±Ø¬Ù…Ø©','msg.reply':'Ø±Ø¯','msg.pin':'ØªØ«Ø¨ÙŠØª','msg.copy':'Ù†Ø³Ø® Ø§Ù„Ù†Øµ' },
    'hi': { ...EN, 'login.tagline':'à¤•à¤®à¥à¤¯à¥à¤¨à¤¿à¤Ÿà¥€ à¤à¤ªà¥à¤¸ à¤®à¥‡à¤‚ à¤œà¥‹ à¤•à¥à¤› à¤†à¤ªà¤•à¥‹ à¤ªà¤¸à¤‚à¤¦ à¤¹à¥ˆ â€” à¤…à¤§à¤¿à¤• à¤†à¤œà¤¼à¤¾à¤¦à¥€, à¤…à¤§à¤¿à¤• à¤•à¤¸à¥à¤Ÿà¤®à¤¾à¤‡à¤œà¤¼à¥‡à¤¶à¤¨ à¤”à¤° à¤¬à¤¿à¤¨à¤¾ à¤ªà¥‡à¤µà¥‰à¤²à¥¤','login.welcome':'à¤µà¤¾à¤ªà¤¸à¥€ à¤ªà¤° à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤¹à¥ˆ!','login.welcomeSub':'à¤†à¤ªà¤•à¥‹ à¤«à¤¿à¤° à¤¸à¥‡ à¤¦à¥‡à¤–à¤•à¤° à¤¬à¤¹à¥à¤¤ à¤–à¥à¤¶à¥€ à¤¹à¥à¤ˆ!','login.email':'à¤ˆà¤®à¥‡à¤² à¤¯à¤¾ à¤«à¤¼à¥‹à¤¨ à¤¨à¤‚à¤¬à¤°','login.password':'à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡','login.forgot':'à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ à¤­à¥‚à¤² à¤—à¤?','login.enter':'à¤²à¥‰à¤— à¤‡à¤¨','login.needAccount':'à¤–à¤¾à¤¤à¤¾ à¤šà¤¾à¤¹à¤¿à¤?','login.register':'à¤°à¤œà¤¿à¤¸à¥à¤Ÿà¤° à¤•à¤°à¥‡à¤‚','login.langNote':'à¤ªà¥‚à¤°à¥€ à¤‡à¤‚à¤Ÿà¤°à¤«à¤¼à¥‡à¤¸ à¤¤à¥à¤°à¤‚à¤¤ à¤¬à¤¦à¤² à¤œà¤¾à¤¤à¥€ à¤¹à¥ˆà¥¤ à¤†à¤ª à¤¬à¤¾à¤¦ à¤®à¥‡à¤‚ à¤¸à¥‡à¤Ÿà¤¿à¤‚à¤—à¥à¤¸ à¤®à¥‡à¤‚ à¤­à¤¾à¤·à¤¾ à¤¬à¤¦à¤² à¤¸à¤•à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤','guide.eyebrow':'à¤¶à¥à¤°à¥à¤†à¤¤','guide.title':'TucanCord à¤®à¥‡à¤‚ à¤†à¤ªà¤•à¤¾ à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤¹à¥ˆ!','guide.subtitle':'à¤œà¤¾à¤¨à¥‡à¤‚ TucanCord à¤•à¥‹ à¤•à¥à¤¯à¤¾ à¤…à¤²à¤— à¤¬à¤¨à¤¾à¤¤à¤¾ à¤¹à¥ˆà¥¤ à¤²à¥‰à¤—à¤¿à¤¨ à¤•à¥‡ à¤¬à¤¾à¤¦ à¤¸à¥€à¤§à¥‡ à¤µà¤¹à¤¾à¤ à¤œà¤¾à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤•à¤¿à¤¸à¥€ à¤†à¤‡à¤Ÿà¤® à¤ªà¤° à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¥‡à¤‚à¥¤','guide.go':'à¤œà¤¾à¤à¤ â†’','nav.friends':'à¤®à¤¿à¤¤à¥à¤°','nav.premiumFree':'à¤¸à¤¬ à¤®à¥à¤«à¤¼à¥à¤¤','nav.shop':'à¤¥à¥€à¤® à¤¶à¥‰à¤ª','sidebar.search':'à¤¬à¤¾à¤¤à¤šà¥€à¤¤ à¤–à¥‹à¤œà¥‡à¤‚ à¤¯à¤¾ à¤¶à¥à¤°à¥‚ à¤•à¤°à¥‡à¤‚','sidebar.dmTitle':'à¤¡à¤¾à¤¯à¤°à¥‡à¤•à¥à¤Ÿ à¤®à¥ˆà¤¸à¥‡à¤œ','status.online':'à¤‘à¤¨à¤²à¤¾à¤‡à¤¨','status.idle':'à¤¨à¤¿à¤·à¥à¤•à¥à¤°à¤¿à¤¯','status.dnd':'à¤ªà¤°à¥‡à¤¶à¤¾à¤¨ à¤¨ à¤•à¤°à¥‡à¤‚','status.offline':'à¤‘à¤«à¤¼à¤²à¤¾à¤‡à¤¨','top.search':'à¤–à¥‹à¤œà¥‡à¤‚','chat.placeholder':'#{channel} à¤®à¥‡à¤‚ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤­à¥‡à¤œà¥‡à¤‚','explore.title':'à¤¸à¤°à¥à¤µà¤° à¤–à¥‹à¤œà¥‡à¤‚','explore.searchBtn':'à¤–à¥‹à¤œà¥‡à¤‚','explore.all':'à¤¸à¤­à¥€','explore.games':'à¤—à¥‡à¤®à¥à¤¸','explore.music':'à¤¸à¤‚à¤—à¥€à¤¤','explore.study':'à¤ªà¤¢à¤¼à¤¾à¤ˆ','explore.tech':'à¤Ÿà¥‡à¤•','explore.art':'à¤•à¤²à¤¾','find.title':'à¤®à¤¿à¤¤à¥à¤° à¤–à¥‹à¤œà¥‡à¤‚','find.create':'+ à¤®à¥‡à¤°à¥€ à¤ªà¥‹à¤¸à¥à¤Ÿ à¤¬à¤¨à¤¾à¤à¤‚','find.delete':'à¤¹à¤Ÿà¤¾à¤à¤','find.visit':'à¤ªà¥à¤°à¥‹à¤«à¤¼à¤¾à¤‡à¤² à¤¦à¥‡à¤–à¥‡à¤‚','find.add':'à¤œà¥‹à¤¡à¤¼à¥‡à¤‚','find.report':'à¤°à¤¿à¤ªà¥‹à¤°à¥à¤Ÿ à¤•à¤°à¥‡à¤‚','notif.title':'à¤¸à¥‚à¤šà¤¨à¤¾à¤à¤','act.title':'à¤—à¤¤à¤¿à¤µà¤¿à¤§à¤¿à¤¯à¤¾à¤','act.open':'à¤–à¥‹à¤²à¥‡à¤‚','free.title':'à¤¸à¤¬ à¤•à¥à¤›à¥¤ à¤®à¥à¤«à¤¼à¥à¤¤à¥¤ à¤¸à¤­à¥€ à¤•à¥‡ à¤²à¤¿à¤à¥¤','music.play':'à¤šà¤²à¤¾à¤à¤','music.queue':'à¤•à¤¤à¤¾à¤°','music.playlists':'à¤ªà¥à¤²à¥‡à¤²à¤¿à¤¸à¥à¤Ÿ','settings.search':'à¤¸à¥‡à¤Ÿà¤¿à¤‚à¤— à¤–à¥‹à¤œà¥‡à¤‚','settings.account':'à¤®à¥‡à¤°à¤¾ à¤–à¤¾à¤¤à¤¾','settings.profile':'à¤®à¥‡à¤°à¥€ à¤ªà¥à¤°à¥‹à¤«à¤¼à¤¾à¤‡à¤²','settings.personalization':'à¤¨à¤¿à¤œà¥€à¤•à¤°à¤£','settings.appearance':'à¤¥à¥€à¤® à¤”à¤° à¤°à¥‚à¤ª','settings.language':'à¤­à¤¾à¤·à¤¾','settings.privacy':'à¤—à¥‹à¤ªà¤¨à¥€à¤¯à¤¤à¤¾','settings.security':'à¤¸à¥à¤°à¤•à¥à¤·à¤¾','settings.logout':'à¤²à¥‰à¤— à¤†à¤‰à¤Ÿ','common.save':'à¤¸à¤¹à¥‡à¤œà¥‡à¤‚','common.cancel':'à¤°à¤¦à¥à¤¦ à¤•à¤°à¥‡à¤‚','common.edit':'à¤¸à¤‚à¤ªà¤¾à¤¦à¤¿à¤¤ à¤•à¤°à¥‡à¤‚','common.delete':'à¤¹à¤Ÿà¤¾à¤à¤','common.create':'à¤¬à¤¨à¤¾à¤à¤','msg.translate':'à¤…à¤¨à¥à¤µà¤¾à¤¦ à¤•à¤°à¥‡à¤‚','msg.reply':'à¤œà¤µà¤¾à¤¬ à¤¦à¥‡à¤‚','msg.pin':'à¤ªà¤¿à¤¨ à¤•à¤°à¥‡à¤‚','msg.copy':'à¤Ÿà¥‡à¤•à¥à¤¸à¥à¤Ÿ à¤•à¥‰à¤ªà¥€ à¤•à¤°à¥‡à¤‚' },
    'id': { ...EN, 'login.tagline':'Semua yang kamu suka dari aplikasi komunitas â€” lebih bebas, lebih bisa dipersonalisasi, tanpa paywall.','login.welcome':'Selamat datang kembali!','login.welcomeSub':'Senang sekali melihatmu lagi!','login.email':'EMAIL ATAU NOMOR TELEPON','login.password':'KATA SANDI','login.forgot':'Lupa kata sandi?','login.enter':'Masuk','login.needAccount':'Butuh akun?','login.register':'Daftar','login.langNote':'Seluruh antarmuka berubah seketika. Kamu bisa mengubah bahasa nanti di Pengaturan.','guide.eyebrow':'LANGKAH PERTAMA','guide.title':'Selamat datang di TucanCord!','guide.subtitle':'Lihat apa yang membuat TucanCord berbeda. Klik item untuk langsung menuju ke sana setelah masuk.','guide.go':'Buka â†’','nav.friends':'Teman','nav.premiumFree':'Semua gratis','nav.shop':'Toko tema','sidebar.search':'Cari atau mulai percakapan','sidebar.dmTitle':'PESAN LANGSUNG','status.online':'Online','status.idle':'Idle','status.dnd':'Jangan Ganggu','status.offline':'Offline','top.search':'Cari','chat.placeholder':'Kirim pesan ke #{channel}','explore.title':'Jelajahi server','explore.searchBtn':'Cari','explore.all':'Semua','explore.games':'Game','explore.music':'Musik','explore.study':'Belajar','explore.tech':'Teknologi','explore.art':'Seni','find.title':'Cari teman','find.create':'+ Buat postingan saya','find.delete':'Hapus','find.visit':'Lihat profil','find.add':'Tambah','find.report':'Laporkan','notif.title':'Notifikasi','act.title':'Aktivitas','act.open':'Buka','free.title':'Semuanya. Gratis. Untuk semua.','music.play':'Putar','music.queue':'Antrean','music.playlists':'Playlist','settings.search':'Cari pengaturan','settings.account':'Akun saya','settings.profile':'Profil saya','settings.personalization':'Personalisasi','settings.appearance':'Tema & tampilan','settings.language':'Bahasa','settings.privacy':'Privasi','settings.security':'Keamanan','settings.logout':'Keluar','common.save':'Simpan','common.cancel':'Batal','common.edit':'Edit','common.delete':'Hapus','common.create':'Buat','msg.translate':'Terjemahkan','msg.reply':'Balas','msg.pin':'Sematkan','msg.copy':'Salin teks' },
    'vi': { ...EN, 'login.tagline':'Má»i thá»© báº¡n yÃªu thÃ­ch á»Ÿ á»©ng dá»¥ng cá»™ng Ä‘á»“ng â€” tá»± do hÆ¡n, cÃ¡ nhÃ¢n hÃ³a hÆ¡n vÃ  khÃ´ng cÃ³ tÆ°á»ng phÃ­.','login.welcome':'ChÃ o má»«ng trá»Ÿ láº¡i!','login.welcomeSub':'Ráº¥t vui Ä‘Æ°á»£c gáº·p láº¡i báº¡n!','login.email':'EMAIL HOáº¶C Sá» ÄIá»†N THOáº I','login.password':'Máº¬T KHáº¨U','login.forgot':'QuÃªn máº­t kháº©u?','login.enter':'ÄÄƒng nháº­p','login.needAccount':'Cáº§n tÃ i khoáº£n?','login.register':'ÄÄƒng kÃ½','login.langNote':'ToÃ n bá»™ giao diá»‡n sáº½ thay Ä‘á»•i ngay láº­p tá»©c. Báº¡n cÃ³ thá»ƒ Ä‘á»•i ngÃ´n ngá»¯ sau trong CÃ i Ä‘áº·t.','guide.eyebrow':'BÆ¯á»šC Äáº¦U','guide.title':'ChÃ o má»«ng Ä‘áº¿n vá»›i TucanCord!','guide.subtitle':'KhÃ¡m phÃ¡ Ä‘iá»u khiáº¿n TucanCord khÃ¡c biá»‡t. Nháº¥p vÃ o má»™t má»¥c Ä‘á»ƒ Ä‘i tháº³ng Ä‘áº¿n Ä‘Ã³ sau khi Ä‘Äƒng nháº­p.','guide.go':'Äi tá»›i â†’','nav.friends':'Báº¡n bÃ¨','nav.premiumFree':'Táº¥t cáº£ miá»…n phÃ­','nav.shop':'Cá»­a hÃ ng chá»§ Ä‘á»','sidebar.search':'TÃ¬m hoáº·c báº¯t Ä‘áº§u cuá»™c trÃ² chuyá»‡n','sidebar.dmTitle':'TIN NHáº®N TRá»°C TIáº¾P','status.online':'Trá»±c tuyáº¿n','status.idle':'Chá»','status.dnd':'KhÃ´ng lÃ m phiá»n','status.offline':'Ngoáº¡i tuyáº¿n','top.search':'TÃ¬m kiáº¿m','chat.placeholder':'Nháº¯n tin tá»›i #{channel}','explore.title':'KhÃ¡m phÃ¡ mÃ¡y chá»§','explore.searchBtn':'TÃ¬m kiáº¿m','explore.all':'Táº¥t cáº£','explore.games':'TrÃ² chÆ¡i','explore.music':'Ã‚m nháº¡c','explore.study':'Há»c táº­p','explore.tech':'CÃ´ng nghá»‡','explore.art':'Nghá»‡ thuáº­t','find.title':'TÃ¬m báº¡n','find.create':'+ Táº¡o bÃ i Ä‘Äƒng cá»§a tÃ´i','find.delete':'XÃ³a','find.visit':'Xem há»“ sÆ¡','find.add':'ThÃªm','find.report':'BÃ¡o cÃ¡o','notif.title':'ThÃ´ng bÃ¡o','act.title':'Hoáº¡t Ä‘á»™ng','act.open':'Má»Ÿ','free.title':'Táº¥t cáº£. Miá»…n phÃ­. Cho má»i ngÆ°á»i.','music.play':'PhÃ¡t','music.queue':'HÃ ng Ä‘á»£i','music.playlists':'Danh sÃ¡ch phÃ¡t','settings.search':'TÃ¬m cÃ i Ä‘áº·t','settings.account':'TÃ i khoáº£n cá»§a tÃ´i','settings.profile':'Há»“ sÆ¡ cá»§a tÃ´i','settings.personalization':'CÃ¡ nhÃ¢n hÃ³a','settings.appearance':'Chá»§ Ä‘á» & giao diá»‡n','settings.language':'NgÃ´n ngá»¯','settings.privacy':'Quyá»n riÃªng tÆ°','settings.security':'Báº£o máº­t','settings.logout':'ÄÄƒng xuáº¥t','common.save':'LÆ°u','common.cancel':'Há»§y','common.edit':'Chá»‰nh sá»­a','common.delete':'XÃ³a','common.create':'Táº¡o','msg.translate':'Dá»‹ch','msg.reply':'Tráº£ lá»i','msg.pin':'Ghim','msg.copy':'Sao chÃ©p vÄƒn báº£n' },
    'th': { ...EN, 'login.tagline':'à¸—à¸¸à¸à¸­à¸¢à¹ˆà¸²à¸‡à¸—à¸µà¹ˆà¸„à¸¸à¸“à¸£à¸±à¸à¹ƒà¸™à¹à¸­à¸›à¸Šà¸¸à¸¡à¸Šà¸™ â€” à¸­à¸´à¸ªà¸£à¸°à¸¡à¸²à¸à¸‚à¸¶à¹‰à¸™ à¸›à¸£à¸±à¸šà¹à¸•à¹ˆà¸‡à¹„à¸”à¹‰à¸¡à¸²à¸à¸‚à¸¶à¹‰à¸™ à¹à¸¥à¸°à¹„à¸¡à¹ˆà¸¡à¸µà¹€à¸žà¸¢à¹Œà¸§à¸­à¸¥à¸¥à¹Œ','login.welcome':'à¸¢à¸´à¸™à¸”à¸µà¸•à¹‰à¸­à¸™à¸£à¸±à¸šà¸à¸¥à¸±à¸šà¸¡à¸²!','login.welcomeSub':'à¸”à¸µà¹ƒà¸ˆà¸—à¸µà¹ˆà¹„à¸”à¹‰à¸žà¸šà¸„à¸¸à¸“à¸­à¸µà¸à¸„à¸£à¸±à¹‰à¸‡!','login.email':'à¸­à¸µà¹€à¸¡à¸¥à¸«à¸£à¸·à¸­à¸«à¸¡à¸²à¸¢à¹€à¸¥à¸‚à¹‚à¸—à¸£à¸¨à¸±à¸žà¸—à¹Œ','login.password':'à¸£à¸«à¸±à¸ªà¸œà¹ˆà¸²à¸™','login.forgot':'à¸¥à¸·à¸¡à¸£à¸«à¸±à¸ªà¸œà¹ˆà¸²à¸™?','login.enter':'à¹€à¸‚à¹‰à¸²à¸ªà¸¹à¹ˆà¸£à¸°à¸šà¸š','login.needAccount':'à¸•à¹‰à¸­à¸‡à¸à¸²à¸£à¸šà¸±à¸à¸Šà¸µ?','login.register':'à¸¥à¸‡à¸—à¸°à¹€à¸šà¸µà¸¢à¸™','login.langNote':'à¸­à¸´à¸™à¹€à¸—à¸­à¸£à¹Œà¹€à¸Ÿà¸‹à¸—à¸±à¹‰à¸‡à¸«à¸¡à¸”à¸ˆà¸°à¹€à¸›à¸¥à¸µà¹ˆà¸¢à¸™à¸—à¸±à¸™à¸—à¸µ à¸„à¸¸à¸“à¸ªà¸²à¸¡à¸²à¸£à¸–à¹€à¸›à¸¥à¸µà¹ˆà¸¢à¸™à¸ à¸²à¸©à¸²à¹„à¸”à¹‰à¸ à¸²à¸¢à¸«à¸¥à¸±à¸‡à¹ƒà¸™à¸à¸²à¸£à¸•à¸±à¹‰à¸‡à¸„à¹ˆà¸²','guide.eyebrow':'à¹€à¸£à¸´à¹ˆà¸¡à¸•à¹‰à¸™à¹ƒà¸Šà¹‰à¸‡à¸²à¸™','guide.title':'à¸¢à¸´à¸™à¸”à¸µà¸•à¹‰à¸­à¸™à¸£à¸±à¸šà¸ªà¸¹à¹ˆ TucanCord!','guide.subtitle':'à¸”à¸¹à¸§à¹ˆà¸²à¸­à¸°à¹„à¸£à¸—à¸³à¹ƒà¸«à¹‰ TucanCord à¹à¸•à¸à¸•à¹ˆà¸²à¸‡ à¸„à¸¥à¸´à¸à¸£à¸²à¸¢à¸à¸²à¸£à¹€à¸žà¸·à¹ˆà¸­à¹„à¸›à¸¢à¸±à¸‡à¸ˆà¸¸à¸”à¸™à¸±à¹‰à¸™à¹„à¸”à¹‰à¸—à¸±à¸™à¸—à¸µà¸«à¸¥à¸±à¸‡à¹€à¸‚à¹‰à¸²à¸ªà¸¹à¹ˆà¸£à¸°à¸šà¸š','guide.go':'à¹„à¸›à¸—à¸µà¹ˆ â†’','nav.friends':'à¹€à¸žà¸·à¹ˆà¸­à¸™','nav.premiumFree':'à¸Ÿà¸£à¸µà¸—à¸±à¹‰à¸‡à¸«à¸¡à¸”','nav.shop':'à¸£à¹‰à¸²à¸™à¸˜à¸µà¸¡','sidebar.search':'à¸„à¹‰à¸™à¸«à¸²à¸«à¸£à¸·à¸­à¹€à¸£à¸´à¹ˆà¸¡à¸à¸²à¸£à¸ªà¸™à¸—à¸™à¸²','sidebar.dmTitle':'à¸‚à¹‰à¸­à¸„à¸§à¸²à¸¡à¸ªà¹ˆà¸§à¸™à¸•à¸±à¸§','status.online':'à¸­à¸­à¸™à¹„à¸¥à¸™à¹Œ','status.idle':'à¹„à¸¡à¹ˆà¸­à¸¢à¸¹à¹ˆ','status.dnd':'à¸«à¹‰à¸²à¸¡à¸£à¸šà¸à¸§à¸™','status.offline':'à¸­à¸­à¸Ÿà¹„à¸¥à¸™à¹Œ','top.search':'à¸„à¹‰à¸™à¸«à¸²','chat.placeholder':'à¸ªà¹ˆà¸‡à¸‚à¹‰à¸­à¸„à¸§à¸²à¸¡à¸–à¸¶à¸‡ #{channel}','explore.title':'à¸ªà¸³à¸£à¸§à¸ˆà¹€à¸‹à¸´à¸£à¹Œà¸Ÿà¹€à¸§à¸­à¸£à¹Œ','explore.searchBtn':'à¸„à¹‰à¸™à¸«à¸²','explore.all':'à¸—à¸±à¹‰à¸‡à¸«à¸¡à¸”','explore.games':'à¹€à¸à¸¡','explore.music':'à¹€à¸žà¸¥à¸‡','explore.study':'à¸à¸²à¸£à¹€à¸£à¸µà¸¢à¸™','explore.tech':'à¹€à¸—à¸„à¹‚à¸™à¹‚à¸¥à¸¢à¸µ','explore.art':'à¸¨à¸´à¸¥à¸›à¸°','find.title':'à¸«à¸²à¹€à¸žà¸·à¹ˆà¸­à¸™','find.create':'+ à¸ªà¸£à¹‰à¸²à¸‡à¹‚à¸žà¸ªà¸•à¹Œà¸‚à¸­à¸‡à¸‰à¸±à¸™','find.delete':'à¸¥à¸š','find.visit':'à¸”à¸¹à¹‚à¸›à¸£à¹„à¸Ÿà¸¥à¹Œ','find.add':'à¹€à¸žà¸´à¹ˆà¸¡','find.report':'à¸£à¸²à¸¢à¸‡à¸²à¸™','notif.title':'à¸à¸²à¸£à¹à¸ˆà¹‰à¸‡à¹€à¸•à¸·à¸­à¸™','act.title':'à¸à¸´à¸ˆà¸à¸£à¸£à¸¡','act.open':'à¹€à¸›à¸´à¸”','free.title':'à¸—à¸¸à¸à¸­à¸¢à¹ˆà¸²à¸‡ à¸Ÿà¸£à¸µ à¸ªà¸³à¸«à¸£à¸±à¸šà¸—à¸¸à¸à¸„à¸™','music.play':'à¹€à¸¥à¹ˆà¸™','music.queue':'à¸„à¸´à¸§','music.playlists':'à¹€à¸žà¸¥à¸¢à¹Œà¸¥à¸´à¸ªà¸•à¹Œ','settings.search':'à¸„à¹‰à¸™à¸«à¸²à¸à¸²à¸£à¸•à¸±à¹‰à¸‡à¸„à¹ˆà¸²','settings.account':'à¸šà¸±à¸à¸Šà¸µà¸‚à¸­à¸‡à¸‰à¸±à¸™','settings.profile':'à¹‚à¸›à¸£à¹„à¸Ÿà¸¥à¹Œà¸‚à¸­à¸‡à¸‰à¸±à¸™','settings.personalization':'à¸à¸²à¸£à¸›à¸£à¸±à¸šà¹à¸•à¹ˆà¸‡','settings.appearance':'à¸˜à¸µà¸¡à¹à¸¥à¸°à¸£à¸¹à¸›à¸¥à¸±à¸à¸©à¸“à¹Œ','settings.language':'à¸ à¸²à¸©à¸²','settings.privacy':'à¸„à¸§à¸²à¸¡à¹€à¸›à¹‡à¸™à¸ªà¹ˆà¸§à¸™à¸•à¸±à¸§','settings.security':'à¸„à¸§à¸²à¸¡à¸›à¸¥à¸­à¸”à¸ à¸±à¸¢','settings.logout':'à¸­à¸­à¸à¸ˆà¸²à¸à¸£à¸°à¸šà¸š','common.save':'à¸šà¸±à¸™à¸—à¸¶à¸','common.cancel':'à¸¢à¸à¹€à¸¥à¸´à¸','common.edit':'à¹à¸à¹‰à¹„à¸‚','common.delete':'à¸¥à¸š','common.create':'à¸ªà¸£à¹‰à¸²à¸‡','msg.translate':'à¹à¸›à¸¥','msg.reply':'à¸•à¸­à¸šà¸à¸¥à¸±à¸š','msg.pin':'à¸›à¸±à¸à¸«à¸¡à¸¸à¸”','msg.copy':'à¸„à¸±à¸”à¸¥à¸­à¸à¸‚à¹‰à¸­à¸„à¸§à¸²à¸¡' }
  });


  // ==================== STATE ====================
  const STORAGE_KEY = 'tucancord_state_v1';
  const DEFAULT_STATE = {
    lang: 'pt-BR',
    loggedIn: false,
    firstLoginDone: false,
    user: {
      name: 'VocÃª',
      username: 'voce',
      discriminator: '0001',
      email: 'voce@exemplo.com',
      phone: '',
      bio: 'Curtindo o TucanCord â€” comunicaÃ§Ã£o sem paywall. ðŸ¦',
      pronouns: 'ele/dele',
      avatar: 'https://api.dicebear.com/9.x/thumbs/svg?seed=Tucano&backgroundColor=d4162a',
      banner: 'linear-gradient(120deg,#8f0f1d,#d4162a,#ff7a5a)',
      bannerType: 'gradient',
      status: 'online',
      customStatus: 'Explorando o TucanCord',
      nameColor: '#ffffff',
      nameGradient: '',
      aboutTabs: ['Sobre mim', 'Redes sociais', 'Jogos', 'MÃºsica'],
      connections: { spotify: false, tiktok: false, youtube: false }
    },
    theme: {
      accent: '#d4162a',
      accent2: '#ff3b4f',
      bgTertiary: '#111114',
      bgSecondary: '#18181c',
      bgPrimary: '#1e1f24',
      text: '#f2f3f5',
      textMuted: '#b5bac1',
      msgColor: '#dbdee1',
      nameColor: '#f2f3f5',
      channelColor: '#949ba4',
      font: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      fontSize: 16,
      radius: 10,
      wallpaper: 'none',
      wallpaperOpacity: 0.18,
      density: 'comfortable',
      gradientUI: true,
      customCSS: '',
      soundPack: 'Tucan Classic',
      notifSound: 'Pop suave',
      callJoinSound: 'Entrada suave',
      callLeaveSound: 'SaÃ­da suave',
      mentionSound: 'Ping Tucan'
    },
    privacy: { dmFromServers: true, friendRequestsAll: true, showActivity: true, showSpotify: true, readReceipts: true, allowMentions: true },
    security: { twoFactor: false, emailVerified: true, sessions: [{id:'s1', device:'Windows â€¢ Este navegador', where:'Brasil', active:true, now:true}, {id:'s2', device:'Android â€¢ TucanCord Mobile', where:'SÃ£o Paulo, BR', active:true, now:false}] },
    notifications: { enabled: true, mentions: true, dms: true, serverPings: true, sounds: true, desktop: false },
    voice: { inputGain: 80, outputVol: 90, noiseSuppression: true, echoCancel: true, autoGain: true, camera: 'PadrÃ£o', mic: 'PadrÃ£o', quality: 'Alta', pushToTalk: false },
    activeServerId: 'tucancord',
    activeChannelId: 'geral',
    activeView: 'chat',
    myFriendPost: null,
    blockedUsers: [],
    friendPosts: [],
    playlists: [
      { id:'p1', name:'Favoritas do servidor', tracks:[{title:'lofi hip hop radio', author:'Lofi Girl', dur:'LIVE', thumb:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=120&q=60&auto=format&fit=crop'},{title:'Synthwave Mix 2026', author:'Neon Drive', dur:'52:10', thumb:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&q=60&auto=format&fit=crop'}] }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return deepMerge(structuredClone(DEFAULT_STATE), parsed);
    } catch { return structuredClone(DEFAULT_STATE); }
  }
  function deepMerge(base, extra) {
    for (const k of Object.keys(extra || {})) {
      if (extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k]) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        base[k] = deepMerge(base[k], extra[k]);
      } else {
        base[k] = extra[k];
      }
    }
    return base;
  }
  const state = loadState();
  // normalize read/mute state (for upgrades)
  state.readState = state.readState || {};
  state.readState.channels = state.readState.channels || {};
  state.readState.dms = state.readState.dms || {};
  state.readState.servers = state.readState.servers || {};
  state.muted = state.muted || {};
  state.muted.channels = state.muted.channels || {};
  state.muted.dms = state.muted.dms || {};
  state.muted.servers = state.muted.servers || {};
  // demo defaults (only when not previously set)
  if (!state._readDefaultsV1) {
    state.readState.channels['sugestoes'] = 'unread';
    state.readState.channels['anuncios'] = 'unread';
    state.readState.dms['dm-ana'] = 'unread';
    state.readState.servers['jogos'] = 'unread';
    state.readState.servers['musica'] = 'unread';
    state._readDefaultsV1 = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }
  function isChannelUnread(id){ return state.readState.channels[id] === 'unread'; }
  function isDmUnread(id){ return state.readState.dms[id] === 'unread'; }
  function isServerUnread(id){
    if (state.readState.servers[id] === 'unread') return true;
    const chs = (CHANNELS[id] || []).filter(c=>!c.cat);
    return chs.some(c => isChannelUnread(c.id));
  }
  function markChannelRead(id, read=true){ state.readState.channels[id] = read ? 'read' : 'unread'; saveState(); }
  function markDmRead(id, read=true){ state.readState.dms[id] = read ? 'read' : 'unread'; saveState(); }
  function markServerRead(id, read=true){
    state.readState.servers[id] = read ? 'read' : 'unread';
    (CHANNELS[id]||[]).forEach(c=>{ if(!c.cat) state.readState.channels[c.id] = read ? 'read' : 'unread'; });
    saveState();
  }
  function markAllRead(){
    Object.keys(CHANNELS).forEach(sid => markServerRead(sid, true));
    DM_THREADS.forEach(dm => markDmRead(dm.id, true));
    state.readState.servers = state.readState.servers || {};
    SERVERS.forEach(s=> state.readState.servers[s.id]='read');
    saveState();
  }
  function isMutedChannel(id){ return !!state.muted.channels[id]; }
  function isMutedServer(id){ return !!state.muted.servers[id]; }
  function isMutedDm(id){ return !!state.muted.dms[id]; }
  function toggleMuteChannel(id){ state.muted.channels[id]=!state.muted.channels[id]; saveState(); return state.muted.channels[id]; }
  function toggleMuteServer(id){ state.muted.servers[id]=!state.muted.servers[id]; saveState(); return state.muted.servers[id]; }
  function toggleMuteDm(id){ state.muted.dms[id]=!state.muted.dms[id]; saveState(); return state.muted.dms[id]; }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  // ==================== DATA ====================
  const SERVERS = [
    { id:'tucancord', name:'TucanCord HQ', icon:'tucancord.png', color:'#d4162a', banner:'linear-gradient(120deg,#6e0f18,#d4162a,#ff7a5a)', desc:'Servidor oficial do TucanCord. Novidades, suporte e comunidade.', members:12840, online:3240, tag:'official' },
    { id:'jogos', name:'Zona dos Jogos', icon:'', letter:'ðŸŽ®', color:'#5865f2', banner:'linear-gradient(120deg,#1f2a6d,#5865f2,#8ea1ff)', desc:'Encontre squad, marque partidas e converse sobre games.', members:8420, online:1204, tag:'games' },
    { id:'musica', name:'EstÃºdio Musical', icon:'', letter:'ðŸŽµ', color:'#23a55a', banner:'linear-gradient(120deg,#0f5f35,#23a55a,#8be0a8)', desc:'Playlists, jams, recomendaÃ§Ãµes e salas de mÃºsica.', members:5310, online:860, tag:'music' },
    { id:'estudos', name:'Cantinho dos Estudos', icon:'', letter:'ðŸ“š', color:'#f0b232', banner:'linear-gradient(120deg,#8a5a00,#f0b232,#ffd77a)', desc:'Foco, dicas, grupos de estudo e produtividade.', members:3920, online:410, tag:'study' },
    { id:'arte', name:'AteliÃª Criativo', icon:'', letter:'ðŸŽ¨', color:'#eb459e', banner:'linear-gradient(120deg,#7a1f56,#eb459e,#ff9ed0)', desc:'Arte, design, temas do TucanCord e feedback.', members:2710, online:330, tag:'art' }
  ];

  const CHANNELS = {
    tucancord: [
      { cat:'BEM-VINDO' },
      { id:'boas-vindas', name:'boas-vindas', type:'text', topic:'Diga oi e conheÃ§a a comunidade!', banner:'Novo por aqui? Leia as regras e personalize seu perfil em ConfiguraÃ§Ãµes.' },
      { id:'regras', name:'regras', type:'text', topic:'Regras da comunidade TucanCord.' },
      { id:'anuncios', name:'anÃºncios', type:'announcement', topic:'Novidades oficiais do TucanCord.' },
      { cat:'GERAL' },
      { id:'geral', name:'geral', type:'text', topic:'Conversa geral â€” bem-vindo ao TucanCord!' },
      { id:'mÃ­dia', name:'mÃ­dia-e-clipes', type:'text', topic:'Compartilhe imagens, vÃ­deos e GIFs (atÃ© 500 MB!).' },
      { id:'sugestoes', name:'sugestÃµes', type:'forum', topic:'Envie ideias e vote nas sugestÃµes da comunidade.' },
      { cat:'VOZ E MÃšSICA' },
      { id:'sala-voz', name:'Sala de voz', type:'voice', topic:'Conversa por voz.' },
      { id:'sala-musica', name:'Sala de mÃºsica', type:'music', topic:'OuÃ§a mÃºsica em grupo com o TucanCord Music.' },
      { id:'sala-video', name:'Sala de vÃ­deo', type:'video', topic:'Chamadas de vÃ­deo e transmissÃ£o de tela.' }
    ],
    jogos: [
      { cat:'JOGOS' },
      { id:'jogos-geral', name:'geral', type:'text', topic:'Conversa sobre jogos.' },
      { id:'lfg', name:'procurando-grupo', type:'text', topic:'Monte seu squad.' },
      { id:'voz-jogos', name:'Sala de partida', type:'voice', topic:'Bora jogar.' }
    ],
    musica: [
      { cat:'MÃšSICA' },
      { id:'musica-geral', name:'geral', type:'text', topic:'Fale sobre mÃºsica.' },
      { id:'recomendacoes', name:'recomendaÃ§Ãµes', type:'text', topic:'Compartilhe mÃºsicas.' },
      { id:'voz-musica', name:'Lounge musical', type:'music', topic:'Sala de mÃºsica compartilhada.' }
    ],
    estudos: [
      { cat:'ESTUDOS' },
      { id:'estudos-geral', name:'geral', type:'text', topic:'Estudos e foco.' },
      { id:'duvidas', name:'dÃºvidas', type:'forum', topic:'Tire dÃºvidas.' },
      { id:'voz-estudos', name:'Sala silenciosa', type:'voice', topic:'Foco total.' }
    ],
    arte: [
      { cat:'ARTE' },
      { id:'arte-geral', name:'geral', type:'text', topic:'Mostre sua arte.' },
      { id:'temas', name:'temas-tucancord', type:'text', topic:'Compartilhe temas e CSS.' },
      { id:'voz-arte', name:'AteliÃª de voz', type:'voice', topic:'Conversa criativa.' }
    ]
  };

  const MEMBERS = [
    { id:'m1', name:'Luna', username:'luna', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Luna&backgroundColor=7c3aed', color:'#c084fc', role:'Admin', status:'online', activity:'Ouvindo Spotify â€¢ lo-fi beats', bio:'Designer e fÃ£ de lo-fi. FaÃ§o temas para o TucanCord.', game:'Minecraft' },
    { id:'m2', name:'Rafa', username:'rafa', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Rafa&backgroundColor=2563eb', color:'#60a5fa', role:'Moderador', status:'online', activity:'Jogando Valorant', bio:'Sempre pronto pra uma ranked.', game:'Valorant' },
    { id:'m3', name:'Bia', username:'bia', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Bia&backgroundColor=059669', color:'#34d399', role:'Membro', status:'idle', activity:'Estudando', bio:'Amante de mÃºsica e comunidades tranquilas.', game:'Genshin Impact' },
    { id:'m4', name:'Theo', username:'theo', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Theo&backgroundColor=ea580c', color:'#fb923c', role:'Membro', status:'online', activity:'No TucanCord Music', bio:'Curador de playlists. Manda seu som!', game:'Fortnite' },
    { id:'m5', name:'Nico', username:'nico', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Nico&backgroundColor=0891b2', color:'#22d3ee', role:'Membro', status:'dnd', activity:'NÃ£o perturbe', bio:'Dev e criador de automaÃ§Ãµes.', game:'Roblox' },
    { id:'m6', name:'TucanBot', username:'tucanbot', avatar:'https://api.dicebear.com/9.x/bottts/svg?seed=TucanBot&backgroundColor=d4162a', color:'#ff7a86', role:'Bot nativo', status:'online', activity:'Protegendo o servidor', bio:'ModeraÃ§Ã£o, mÃºsica, nÃ­veis e automaÃ§Ãµes â€” tudo nativo.', bot:true }
  ];

  function defaultMessages() {
    return {
      'geral': [
        { id:'m1', author:'TucanBot', avatar:MEMBERS[5].avatar, color:'#ff7a86', bot:true, time:'Hoje Ã s 10:00', text:'Bem-vindo ao <span class="mention">#geral</span> do TucanCord! ðŸ¦\n\nAqui vocÃª tem tudo o que ama em apps de comunidade â€” sÃ³ que com **mais liberdade**, **mais personalizaÃ§Ã£o** e **zero paywall**. Nada de Nitro. Nada de limites artificiais.', reactions:[{e:'ðŸ¦',n:12,me:true},{e:'ðŸ”¥',n:8,me:false}] },
        { id:'m2', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 10:05', text:'gente, o editor de temas Ã© absurdo. dÃ¡ pra mudar literalmente TUDO: cores, gradientes, fontes, wallpaper por conversa... e ainda dÃ¡ pra publicar na loja de temas ðŸ˜­', reactions:[{e:'ðŸŽ¨',n:5,me:false}] },
        { id:'m3', author:'Rafa', avatar:MEMBERS[1].avatar, color:'#60a5fa', time:'Hoje Ã s 10:07', text:'e o melhor: o Jockie Music jÃ¡ tÃ¡ nativo. Ã© sÃ³ abrir o painel de mÃºsica, colar o link do YouTube e tocar na call. sem adicionar bot nenhum.', reactions:[{e:'ðŸŽµ',n:6,me:true}] },
        { id:'m4', author:'Bia', avatar:MEMBERS[2].avatar, color:'#34d399', time:'Hoje Ã s 10:10', text:'testei os logs de auditoria tambÃ©m. dÃ¡ pra ver tudo numa tela sÃ³: entradas, saÃ­das, mensagens apagadas, cargos, bans... muito mais rÃ¡pido que ficar caÃ§ando em bot.', reactions:[{e:'ðŸ›¡ï¸',n:3,me:false}] },
        { id:'m5', author:'Theo', avatar:MEMBERS[3].avatar, color:'#fb923c', time:'Hoje Ã s 10:14', text:'upload de 500 MB grÃ¡tis. GIF no avatar grÃ¡tis. banner animado grÃ¡tis. figurinha animada grÃ¡tis. finalmente. ðŸ«¡' }
      ],
      'boas-vindas': [
        { id:'b1', author:'TucanBot', avatar:MEMBERS[5].avatar, color:'#ff7a86', bot:true, time:'Hoje Ã s 09:00', text:'ðŸ‘‹ OlÃ¡! Este Ã© o canal de boas-vindas.\n\nâ€¢ Leia as regras em #regras\nâ€¢ Personalize seu perfil em ConfiguraÃ§Ãµes > Meu perfil\nâ€¢ ConheÃ§a as novidades em ConfiguraÃ§Ãµes > Ajuda > Novidades do TucanCord\nâ€¢ Procure amigos na aba "Procurar amigos" na barra lateral\n\nBom papo!' }
      ],
      'anuncios': [
        { id:'a1', author:'Equipe TucanCord', avatar:'tucancord.png', color:'#ff6b7a', time:'Hoje Ã s 08:00', text:'ðŸš€ TucanCord lanÃ§ado!\n\nTudo grÃ¡tis. Sem Nitro. Sem paywall. Sem limites artificiais.\n\nExplore as novidades no guia de boas-vindas e personalize o app do seu jeito.' }
      ],
      'sugestoes': [
        { id:'s1', author:'Nico', avatar:MEMBERS[4].avatar, color:'#22d3ee', time:'Ontem Ã s 20:11', text:'SugestÃ£o: adicionar mais presets de gradiente no editor de perfil. Votem aqui! ðŸ‘', reactions:[{e:'ðŸ‘',n:24,me:false},{e:'ðŸ”¥',n:9,me:false}] }
      ],
      'mÃ­dia': [
        { id:'md1', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 11:20', text:'Olha esse tema que eu fiz no editor ðŸ‘‡ (exportei pela Loja de temas!)', reactions:[{e:'ðŸ˜',n:7,me:false}] }
      ],
      'jogos-geral': [
        { id:'jg1', author:'Rafa', avatar:MEMBERS[1].avatar, color:'#60a5fa', time:'Hoje Ã s 12:00', text:'AlguÃ©m pra ranked hoje Ã  noite? Bora montar squad no #procurando-grupo.' }
      ],
      'lfg': [
        { id:'lfg1', author:'Theo', avatar:MEMBERS[3].avatar, color:'#fb923c', time:'Hoje Ã s 12:10', text:'Procurando duo pra jogar agora. Rank ouro+. Bora!' }
      ],
      'musica-geral': [
        { id:'mg1', author:'Theo', avatar:MEMBERS[3].avatar, color:'#fb923c', time:'Hoje Ã s 13:00', text:'Coloquei uma playlist nova na sala de mÃºsica. Entra aÃ­! ðŸŽ§' }
      ],
      'recomendacoes': [
        { id:'rc1', author:'Bia', avatar:MEMBERS[2].avatar, color:'#34d399', time:'Hoje Ã s 13:20', text:'RecomendaÃ§Ã£o do dia: https://www.youtube.com/watch?v=jfKfPfyJRdk â€” lofi perfeito pra estudar.' }
      ],
      'estudos-geral': [
        { id:'eg1', author:'Bia', avatar:MEMBERS[2].avatar, color:'#34d399', time:'Hoje Ã s 14:00', text:'SessÃ£o de foco Ã s 19h. Quem vem?' }
      ],
      'duvidas': [
        { id:'dv1', author:'Nico', avatar:MEMBERS[4].avatar, color:'#22d3ee', time:'Hoje Ã s 14:30', text:'AlguÃ©m tem dica de organizaÃ§Ã£o para projeto grande? To usando automaÃ§Ãµes do TucanCord pra lembrar tarefas.' }
      ],
      'arte-geral': [
        { id:'ag1', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 15:00', text:'Postem seus temas! Quero ver o que vocÃªs estÃ£o criando no editor avanÃ§ado ðŸŽ¨' }
      ],
      'temas': [
        { id:'tm1', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 15:10', text:'Publiquei meu tema "Neon Carmesim" na Loja de temas. Fiquem Ã  vontade pra instalar!' }
      ]
    };
  }

  const DM_THREADS = [
    { id:'dm-luna', userId:'m1', name:'Luna', avatar:MEMBERS[0].avatar, status:'online', last:'eu amei seu tema!', messages:[
      { id:'d1', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 11:30', text:'oii! vi que vocÃª entrou no TucanCord ðŸ˜„' },
      { id:'d2', author:'VocÃª', avatar:state.user.avatar, color:'#ff8b96', time:'Hoje Ã s 11:31', text:'oi! tÃ´ testando agora. tÃ¡ muito bonito!' },
      { id:'d3', author:'Luna', avatar:MEMBERS[0].avatar, color:'#c084fc', time:'Hoje Ã s 11:32', text:'eu amei seu tema!' }
    ]},
    { id:'dm-rafa', userId:'m2', name:'Rafa', avatar:MEMBERS[1].avatar, status:'online', last:'bora jogar mais tarde?', messages:[
      { id:'d1', author:'Rafa', avatar:MEMBERS[1].avatar, color:'#60a5fa', time:'Hoje Ã s 12:40', text:'bora jogar mais tarde?' }
    ]},
    { id:'dm-bia', userId:'m3', name:'Bia', avatar:MEMBERS[2].avatar, color:'#34d399', status:'idle', last:'te mando a playlist!', messages:[
      { id:'d1', author:'Bia', avatar:MEMBERS[2].avatar, color:'#34d399', time:'Ontem Ã s 18:10', text:'te mando a playlist!' }
    ]}
  ];


  let messagesByChannel = defaultMessages();
  let activeDM = null;

  // ==================== I18N HELPERS ====================
  function t(key, vars = {}) {
    const lang = state.lang;
    const dict = I18N[lang] || EN;
    let val = dict[key] ?? EN[key] ?? PT[key] ?? key;
    Object.keys(vars).forEach(k => { val = val.replaceAll(`{${k}}`, vars[k]); });
    return val;
  }
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('<strong>')) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      let val = t(key);
      if (key === 'chat.placeholder') {
        const name = getActiveChannelName();
        val = t('chat.placeholder', { channel: name });
      }
      el.setAttribute('placeholder', val);
    });
    const guideFoot = document.querySelector('[data-i18n="guide.footer"]');
    if (guideFoot) guideFoot.innerHTML = t('guide.footer');
    // re-render guide grids
    const g = $('#novelties-grid');
    if (g) renderGuide(g, false);
    const gs = $('#settings-novelties-grid');
    if (gs) renderGuide(gs, true);
    document.title = 'TucanCord';
  }

  // ==================== UTIL ====================
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  function esc(s='') { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function uid() { return 'id_' + Math.random().toString(36).slice(2,10); }
  function toast(msg, type='') {
    const wrap = $('#toast-wrap');
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity='0'; el.style.transform='translateY(10px)'; setTimeout(()=>el.remove(), 200); }, 2800);
  }
  function openModal(title, bodyHTML, footerHTML='') {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = bodyHTML;
    $('#modal-footer').innerHTML = footerHTML;
    $('#modal-overlay').classList.remove('hidden');
  }
  function closeModal() { $('#modal-overlay').classList.add('hidden'); }
  function fmtBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024*1024) return (bytes/1024).toFixed(1) + ' KB';
    return (bytes/(1024*1024)).toFixed(1) + ' MB';
  }
  function getServer() { return SERVERS.find(s => s.id === state.activeServerId) || SERVERS[0]; }
  function getChannels() { return CHANNELS[state.activeServerId] || CHANNELS.tucancord; }
  function getActiveChannel() { return getChannels().find(c => c.id === state.activeChannelId) || getChannels().find(c => c.type && c.type !== 'category') || {id:'geral',name:'geral',type:'text',topic:''}; }
  function getActiveChannelName() { if (activeDM) return '@' + activeDM.name; const c = getActiveChannel(); return c.name || 'geral'; }
  function isVoiceChannel(ch) { return ch && (ch.type === 'voice' || ch.type === 'music' || ch.type === 'video'); }

  // ==================== THEME ENGINE ====================
  function applyTheme() {
    const th = state.theme;
    const r = document.documentElement.style;
    r.setProperty('--accent', th.accent);
    r.setProperty('--accent-2', th.accent2 || th.accent);
    r.setProperty('--accent-soft', hexToRgba(th.accent, 0.16));
    r.setProperty('--accent-glow', hexToRgba(th.accent, 0.35));
    r.setProperty('--bg-tertiary', th.bgTertiary);
    r.setProperty('--bg-secondary', th.bgSecondary);
    r.setProperty('--bg-primary', th.bgPrimary);
    r.setProperty('--text', th.text);
    r.setProperty('--text-muted', th.textMuted);
    r.setProperty('--msg-color', th.msgColor);
    r.setProperty('--name-color', th.nameColor);
    r.setProperty('--channel-color', th.channelColor);
    r.setProperty('--font', th.font);
    r.setProperty('--msg-font-size', th.fontSize + 'px');
    r.setProperty('--radius', th.radius + 'px');
    r.setProperty('--wallpaper-opacity', th.wallpaperOpacity);
    if (th.wallpaper && th.wallpaper !== 'none') {
      r.setProperty('--wallpaper', `url('${th.wallpaper}')`);
    } else {
      r.setProperty('--wallpaper', 'none');
    }
    // custom CSS (safe: scoped to a style tag we control)
    let styleTag = document.getElementById('custom-user-css');
    if (!styleTag) { styleTag = document.createElement('style'); styleTag.id='custom-user-css'; document.head.appendChild(styleTag); }
    styleTag.textContent = sanitizeCSS(th.customCSS || '');
    // meta theme
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th.accent);
  }
  function hexToRgba(hex, a) {
    try {
      const h = hex.replace('#','');
      const full = h.length === 3 ? h.split('').map(x=>x+x).join('') : h;
      const n = parseInt(full, 16);
      const r = (n>>16)&255, g=(n>>8)&255, b=n&255;
      return `rgba(${r},${g},${b},${a})`;
    } catch { return `rgba(212,22,42,${a})`; }
  }
  function sanitizeCSS(css) {
    // Basic safety: block @import, url() to external http except data/images we allow via wallpaper, expression(), javascript:
    // This is a simple client-side demo sanitizer.
    let s = String(css || '');
    s = s.replace(/@import[^;]+;?/gi, '/* @import bloqueado */');
    s = s.replace(/expression\s*\([^)]*\)/gi, '');
    s = s.replace(/javascript\s*:/gi, '');
    s = s.replace(/behavior\s*:/gi, '');
    return s;
  }


  // ==================== RENDER ====================
  function renderServers() {
    const list = $('#server-list');
    list.innerHTML = SERVERS.map(srv => {
      const active = state.activeServerId===srv.id && state.activeView==='chat' && !activeDM;
      const unread = !active && isServerUnread(srv.id);
      const muted = isMutedServer(srv.id);
      return `
      <button class="server-pill ${active ? 'active':''} ${unread ? 'has-unread':''} ${muted ? 'is-muted':''}" data-server="${srv.id}" data-tooltip="${esc(srv.name)}">
        ${srv.icon ? `<img src="${esc(srv.icon)}" class="server-avatar" alt="${esc(srv.name)}">` : `<span class="server-letter">${esc(srv.letter || srv.name.slice(0,2))}</span>`}
        ${unread ? '<span class="server-unread-dot"></span>' : ''}
      </button>`;
    }).join('');
    // home pill active state
    const homeUnread = DM_THREADS.some(dm => isDmUnread(dm.id));
    $('#home-pill').classList.toggle('active', (state.activeView==='chat' && !!activeDM) || (state.activeView==='home-dms'));
    $('#home-pill').classList.toggle('has-unread', homeUnread && !$('#home-pill').classList.contains('active'));
    $('#rail-explore').classList.toggle('active', state.activeView==='explore');
    $('#rail-find-friends').classList.toggle('active', state.activeView==='find-friends');
  }

  function renderSidebar() {
    const server = getServer();
    const inServer = state.activeView === 'chat' && !activeDM;
    $('#sidebar-header-name')?.remove();
    const titleEl = $('#sidebar-header-title');
    titleEl.innerHTML = `<span class="sidebar-header-name" id="sidebar-header-name">${esc(inServer ? server.name : 'TucanCord')}</span>`;
    const sectionTitle = $('#sidebar-section-title');
    const list = $('#channel-list');
    const nav = $('#sidebar-nav');

    if (activeDM || state.activeView === 'home-dms' || state.activeView === 'nitro-free' || state.activeView === 'shop' || state.activeView === 'notifications' || state.activeView === 'activities') {
      nav.style.display = 'flex';
      sectionTitle.textContent = t('sidebar.dmTitle');
      list.innerHTML = DM_THREADS.map(dm => {
        const unread = isDmUnread(dm.id);
        const muted = isMutedDm(dm.id);
        return `
        <div class="channel-item dm-item ${activeDM && activeDM.id===dm.id ? 'active':''} ${unread?'is-unread':''} ${muted?'is-muted':''}" data-dm="${dm.id}" data-user-id="${esc(dm.userId||'')}">
          <div class="avatar-wrap" style="width:32px;height:32px;flex-shrink:0;">
            <img class="dm-avatar" src="${esc(dm.avatar)}" alt="${esc(dm.name)}">
            <span class="status-dot ${dm.status}" style="border-color:var(--bg-secondary)"></span>
          </div>
          <div class="dm-meta">
            <span class="dm-name">${esc(dm.name)}</span>
            <span class="dm-sub">${esc(dm.last)}</span>
          </div>
          ${unread ? '<span class="dm-unread-dot"></span>' : ''}
        </div>`;
      }).join('');
      return;
    }

    // Server channels
    nav.style.display = 'none';
    sectionTitle.textContent = t('sidebar.channels');
    const channels = getChannels();
    list.innerHTML = channels.map(ch => {
      if (ch.cat) return `<div class="channel-category" data-cat="${esc(ch.cat)}"><span style="font-size:10px;margin-right:2px;">▾</span>${esc(ch.cat)}</div>`;
      const icon = ch.type === 'voice' ? '<span class="channel-voice">🔊</span>' : ch.type === 'music' ? '<span class="channel-voice">🎵</span>' : ch.type === 'video' ? '<span class="channel-voice">📹</span>' : ch.type === 'forum' ? '<span class="channel-hash">💬</span>' : ch.type === 'announcement' ? '<span class="channel-hash">📢</span>' : '<span class="channel-hash">#</span>';
      const active = (!activeDM && state.activeChannelId === ch.id && state.activeView === 'chat');
      const unread = isChannelUnread(ch.id);
      const muted = isMutedChannel(ch.id);
      const badge = (ch.id==='sugestoes' && unread) ? '<span class="channel-badge">3</span>' : '';
      return `<div class="channel-item ${active?'active':''} ${unread?'is-unread':''} ${muted?'is-muted':''}" data-channel="${ch.id}" data-channel-type="${esc(ch.type||'text')}">
        ${icon}<span class="channel-name">${esc(ch.name)}</span>
        ${badge}
      </div>`;
    }).join('');
  }

  function renderTopbar() {
    const icon = $('#topbar-icon');
    const title = $('#topbar-title');
    const topic = $('#topbar-topic');
    if (state.activeView === 'explore') { icon.textContent='ðŸ§­'; title.textContent=t('explore.title'); topic.textContent=t('explore.subtitle'); return; }
    if (state.activeView === 'find-friends') { icon.textContent='ðŸ¤'; title.textContent=t('find.title'); topic.textContent=t('find.subtitle'); return; }
    if (state.activeView === 'notifications') { icon.textContent='ðŸ””'; title.textContent=t('notif.title'); topic.textContent=t('notif.subtitle'); return; }
    if (state.activeView === 'activities') { icon.textContent='ðŸŽ®'; title.textContent=t('act.title'); topic.textContent=t('act.subtitle'); return; }
    if (state.activeView === 'nitro-free') { icon.textContent='âœ¨'; title.textContent=t('nav.premiumFree'); topic.textContent=t('free.subtitle'); return; }
    if (state.activeView === 'shop') { icon.textContent='ðŸŽ'; title.textContent=t('shop.title'); topic.textContent=t('shop.subtitle'); return; }
    if (activeDM) { icon.textContent='@'; title.textContent=activeDM.name; topic.textContent = t('status.'+ (activeDM.status||'online')); return; }
    const ch = getActiveChannel();
    icon.textContent = isVoiceChannel(ch) ? (ch.type==='music'?'ðŸŽµ': ch.type==='video'?'ðŸ“¹':'ðŸ”Š') : '#';
    title.textContent = ch.name || 'geral';
    topic.textContent = ch.topic || '';
  }

  function renderMessages() {
    const wrap = $('#messages');
    const banner = $('#chat-banner');
    if (state.activeView !== 'chat') return;
    let msgs = [];
    let channelName = '';
    let subtitle = '';
    if (activeDM) {
      msgs = activeDM.messages;
      channelName = '@' + activeDM.name;
      subtitle = `InÃ­cio da conversa com ${activeDM.name}.`;
      banner.style.display = 'none';
    } else {
      const ch = getActiveChannel();
      channelName = '#' + ch.name;
      subtitle = t('chat.welcomeSub', {channel: ch.name});
      msgs = messagesByChannel[ch.id] || [];
      if (ch.banner) { banner.style.display='block'; banner.textContent = ch.banner; } else { banner.style.display='none'; }
      if (isVoiceChannel(ch)) {
        wrap.innerHTML = `
          <div class="empty-state" style="margin:auto;padding:60px 20px;">
            <div style="font-size:56px;margin-bottom:14px;">${ch.type==='music'?'ðŸŽµ': ch.type==='video'?'ðŸ“¹':'ðŸ”Š'}</div>
            <h3>${esc(ch.name)}</h3>
            <p style="max-width:420px;margin:8px auto 18px;line-height:1.6;">${esc(ch.topic || '')}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn-primary" id="join-voice-btn">${ch.type==='music' ? 'Entrar e abrir mÃºsica' : (ch.type==='video' ? 'Entrar na chamada de vÃ­deo' : 'Entrar na chamada de voz')}</button>
              ${ch.type==='music' ? '<button class="btn-secondary" id="open-music-standalone">Abrir TucanCord Music</button>' : ''}
            </div>
            <p style="margin-top:16px;font-size:12px;color:#949ba4;">Chamadas globais, sem restriÃ§Ã£o geogrÃ¡fica. Qualidade ajustÃ¡vel.</p>
          </div>`;
        $('#join-voice-btn')?.addEventListener('click', () => openCall(ch.type));
        $('#open-music-standalone')?.addEventListener('click', openMusicPanel);
        return;
      }
    }

    const welcome = !activeDM ? `
      <div style="padding: 24px 16px 8px; margin-top: 20px;">
        <div style="width:68px;height:68px;border-radius:50%;background:#41434a;display:flex;align-items:center;justify-content:center;font-size:34px;color:#fff;margin-bottom:12px;">#</div>
        <h2 style="font-size:32px;font-weight:800;color:#f2f3f5;margin-bottom:8px;">${esc(t('chat.welcome',{channel: (getActiveChannel().name||'geral')}))}</h2>
        <p style="color:#b5bac1;font-size:15px;">${esc(subtitle)}</p>
      </div>
      <div class="day-divider"><span>Hoje</span></div>
    ` : `
      <div style="padding: 24px 16px 8px; margin-top: 20px;">
        <img src="${esc(activeDM.avatar)}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:12px;background:#444;">
        <h2 style="font-size:30px;font-weight:800;color:#f2f3f5;margin-bottom:6px;">${esc(activeDM.name)}</h2>
        <p style="color:#b5bac1;font-size:15px;">${esc(subtitle)}</p>
      </div>
      <div class="day-divider"><span>Hoje</span></div>
    `;

    wrap.innerHTML = welcome + msgs.map(m => messageHTML(m)).join('');
    wrap.scrollTop = wrap.scrollHeight;
  }

  function formatMessageText(text) {
    let s = esc(text);
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    s = s.replace(/#([a-z0-9Ã¡Ã©Ã­Ã³ÃºÃ£ÃµÃ§\-_]+)/gi, '<span class="mention">#$1</span>');
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  function messageHTML(m) {
    const reactions = (m.reactions||[]).map(r => `<button class="reaction ${r.me?'active':''}" data-react="${esc(m.id)}" data-emoji="${esc(r.e)}"><span>${r.e}</span><span>${r.n}</span></button>`).join('');
    return `
      <div class="message-group" data-msg="${esc(m.id)}">
        <img class="msg-avatar" src="${esc(m.avatar)}" alt="${esc(m.author)}" data-user-open="${esc(m.author)}">
        <div class="msg-body">
          <div class="msg-header">
            <span class="msg-author" style="color:${esc(m.color||'var(--name-color)')}" data-user-open="${esc(m.author)}">${esc(m.author)}</span>
            ${m.bot ? '<span class="msg-bot-tag">APP</span>' : ''}
            <span class="msg-time">${esc(m.time)}</span>
          </div>
          <div class="msg-text">${formatMessageText(m.text)}</div>
          ${m.attachment ? renderAttachment(m.attachment) : ''}
          ${reactions ? `<div class="msg-reactions">${reactions}</div>` : ''}
        </div>
        <div class="msg-actions">
          <button class="msg-action-btn" data-msg-action="react" data-id="${esc(m.id)}" title="Reagir">ðŸ˜Š</button>
          <button class="msg-action-btn" data-msg-action="reply" data-id="${esc(m.id)}" title="${esc(t('msg.reply'))}">â†©</button>
          <button class="msg-action-btn" data-msg-action="pin" data-id="${esc(m.id)}" title="${esc(t('msg.pin'))}">ðŸ“Œ</button>
        </div>
      </div>`;
  }
  function renderAttachment(a) {
    if (a.kind === 'image') {
      return `<img class="msg-image" src="${esc(a.url)}" alt="${esc(a.name)}" loading="lazy">`;
    }
    return `<div class="msg-attachment"><div class="msg-attachment-icon">ðŸ“„</div><div style="min-width:0;"><div class="msg-attachment-name">${esc(a.name)}</div><div class="msg-attachment-size">${esc(a.size)} â€¢ Upload concluÃ­do (atÃ© 500 MB grÃ¡tis)</div></div></div>`;
  }


  function renderMembers() {
    const wrap = $('#member-list-inner');
    const groups = { 'ADMIN': [], 'MODERADOR': [], 'BOT NATIVO': [], 'ONLINE': [], 'OFFLINE': [] };
    MEMBERS.forEach(m => {
      if (m.bot) { groups['BOT NATIVO'].push(m); return; }
      if (m.role === 'Admin') groups['ADMIN'].push(m);
      else if (m.role === 'Moderador') groups['MODERADOR'].push(m);
      else if (m.status === 'offline') groups['OFFLINE'].push(m);
      else groups['ONLINE'].push(m);
    });
    // include self
    const selfMember = { id:'me', name: state.user.name, avatar: state.user.avatar, color: state.theme.accent2, role:'VocÃª', status: state.user.status || 'online', activity: state.user.customStatus || '' };
    groups['ONLINE'].unshift(selfMember);

    wrap.innerHTML = Object.entries(groups).filter(([,v]) => v.length).map(([label, items]) => `
      <div class="member-group-label">${label} â€” ${items.length}</div>
      ${items.map(m => `
        <div class="member-item" data-member="${esc(m.id)}">
          <div class="avatar-wrap" style="width:32px;height:32px;flex-shrink:0;">
            <img class="avatar-img" src="${esc(m.avatar)}" alt="${esc(m.name)}">
            <span class="status-dot ${esc(m.status||'offline')}" style="border-color:var(--bg-secondary)"></span>
          </div>
          <div class="member-meta">
            <span class="member-name ${(m.status!=='offline')?'online':''}" style="color:${m.status==='offline'?'':'inherit'}">${m.bot?'<span style="color:#ff7a86">':''}${esc(m.name)}${m.bot?'</span>':''}</span>
            ${m.activity ? `<span class="member-activity">${esc(m.activity)}</span>` : ''}
          </div>
        </div>
      `).join('')}
    `).join('');
  }

  const EXPLORE_SERVERS = [
    { name:'TucanCord Brasil', desc:'Comunidade oficial brasileira. Novidades, suporte e amizades.', members:'54 mil', online:'12 mil', tag:'community', color1:'#8f0f1d', color2:'#d4162a', emoji:'ðŸ¦' },
    { name:'Gamers da Madruga', desc:'Encontre squad, eventos e campeonatos toda semana.', members:'31 mil', online:'4.200', tag:'games', color1:'#1f2a6d', color2:'#5865f2', emoji:'ðŸŽ®' },
    { name:'Lo-fi & Chill', desc:'MÃºsica para estudar, relaxar e conversar.', members:'22 mil', online:'3.100', tag:'music', color1:'#0f5f35', color2:'#23a55a', emoji:'ðŸŽ§' },
    { name:'Estudos & Foco', desc:'Sala de estudos, pomodoro e materiais compartilhados.', members:'18 mil', online:'1.900', tag:'study', color1:'#8a5a00', color2:'#f0b232', emoji:'ðŸ“š' },
    { name:'Dev Brasil', desc:'ProgramaÃ§Ã£o, projetos, carreira e ajuda tÃ©cnica.', members:'40 mil', online:'6.500', tag:'tech', color1:'#0a3d62', color2:'#3c9dd0', emoji:'ðŸ’»' },
    { name:'Arte & Design', desc:'Compartilhe arte, temas, Ã­cones e receba feedback.', members:'15 mil', online:'980', tag:'art', color1:'#7a1f56', color2:'#eb459e', emoji:'ðŸŽ¨' }
  ];

  function renderExplore(filter='all', query='') {
    const grid = $('#explore-grid');
    const q = query.trim().toLowerCase();
    const items = EXPLORE_SERVERS.filter(s => (filter==='all' || s.tag===filter) && (!q || (s.name+s.desc).toLowerCase().includes(q)));
    grid.innerHTML = items.map(s => `
      <div class="server-card">
        <div class="server-card-banner" style="background:linear-gradient(135deg,${s.color1},${s.color2});">
          <div class="server-card-icon" style="display:flex;align-items:center;justify-content:center;font-size:24px;background:#232428;">${s.emoji}</div>
        </div>
        <div class="server-card-body">
          <div class="server-card-name"><span style="color:#57d68d;">âœ“</span>${esc(s.name)}</div>
          <div class="server-card-desc">${esc(s.desc)}</div>
          <div class="server-card-meta"><span><span class="meta-dot"></span>${esc(s.online)} online</span><span>${esc(s.members)} membros</span></div>
        </div>
      </div>
    `).join('') || `<div class="empty-state"><h3>Nenhum servidor encontrado</h3><p>Tente outro filtro.</p></div>`;
  }

  function seedFriendPosts() {
    if (state.friendPosts && state.friendPosts.length) return;
    state.friendPosts = [
      { id:'fp1', name:'Luna', username:'luna#1204', avatar:MEMBERS[0].avatar, bio:'Quero fazer amizades novas pra jogar e ouvir mÃºsica. Amo personalizar temas!', interests:['Arte','Lo-fi','Temas'], games:['Minecraft','Genshin Impact'], langs:['PortuguÃªs','English'], age:'', pref:'Conversar e jogar', status:'online' },
      { id:'fp2', name:'Rafa', username:'rafa#8891', avatar:MEMBERS[1].avatar, bio:'Procuro galera pra ranked e call tranquila. Sem toxicidade.', interests:['FPS','Competitivo'], games:['Valorant','Fortnite'], langs:['PortuguÃªs','EspaÃ±ol'], age:'', pref:'Jogar em grupo', status:'online' },
      { id:'fp3', name:'Theo', username:'theo#3342', avatar:MEMBERS[3].avatar, bio:'Curto trocar playlist e descobrir mÃºsica nova. Bora montar sala no TucanCord Music!', interests:['MÃºsica','Playlists','Tech'], games:['Roblox','Minecraft'], langs:['PortuguÃªs','English'], age:'', pref:'Conversar e ouvir mÃºsica', status:'online' },
      { id:'fp4', name:'Mina', username:'mina#5501', avatar:'https://api.dicebear.com/9.x/thumbs/svg?seed=Mina&backgroundColor=db2777', bio:'Busco amigas/os pra jogar casual e assistir anime. ðŸŒ¸', interests:['Anime','Casual','Desenho'], games:['Genshin Impact','Minecraft'], langs:['PortuguÃªs','æ—¥æœ¬èªž'], age:'', pref:'Amizades leves', status:'idle' }
    ];
    saveState();
  }

  function renderFriendPosts() {
    seedFriendPosts();
    const q = ($('#friend-filter-text')?.value || '').trim().toLowerCase();
    const lang = $('#friend-filter-lang')?.value || 'all';
    const game = $('#friend-filter-game')?.value || 'all';
    const list = $('#friend-posts');
    const items = state.friendPosts.filter(p => {
      const hay = (p.name+' '+p.username+' '+p.bio+' '+p.interests.join(' ')+' '+p.games.join(' ')).toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (lang !== 'all' && !p.langs.some(l => l.toLowerCase().startsWith(lang))) return false;
      if (game !== 'all' && !p.games.includes(game)) return false;
      return true;
    });
    list.innerHTML = items.map(p => `
      <div class="friend-card">
        <div class="friend-card-top">
          <img class="friend-card-avatar" src="${esc(p.avatar)}" alt="${esc(p.name)}">
          <div style="min-width:0;">
            <div class="friend-card-name">${esc(p.name)}</div>
            <div class="friend-card-user">${esc(p.username)}</div>
          </div>
        </div>
        <div class="friend-card-bio">${esc(p.bio)}</div>
        <div class="friend-tags">
          ${p.games.map(g=>`<span class="friend-tag game">ðŸŽ® ${esc(g)}</span>`).join('')}
          ${p.interests.map(i=>`<span class="friend-tag">${esc(i)}</span>`).join('')}
        </div>
        <div class="friend-card-meta">
          <span>ðŸŒ ${esc(p.langs.join(', '))}</span>
          <span>ðŸ¤ ${esc(p.pref)}</span>
        </div>
        <div class="friend-card-actions">
          <button class="btn-primary" data-friend-add="${esc(p.id)}">${esc(t('find.add'))}</button>
          <button class="btn-secondary" data-friend-view="${esc(p.id)}">${esc(t('find.visit'))}</button>
          <button class="btn-icon-plain" data-friend-report="${esc(p.id)}" title="${esc(t('find.report'))}">âš‘</button>
        </div>
      </div>
    `).join('') || `<div class="empty-state" style="grid-column:1/-1;"><h3>Nenhuma publicaÃ§Ã£o encontrada</h3><p>Tente mudar os filtros.</p></div>`;

    renderMyFriendPost();
    renderFriendRecos();
  }

  function renderMyFriendPost() {
    const slot = $('#my-friend-post-slot');
    const p = state.myFriendPost;
    if (!p) {
      slot.innerHTML = `<div>${esc(t('find.noPost'))}</div><button class="btn-secondary" style="margin-top:10px;width:100%;" id="create-post-inline">${esc(t('find.create'))}</button>`;
      $('#create-post-inline')?.addEventListener('click', openFriendPostModal);
      return;
    }
    slot.innerHTML = `
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
        <img src="${esc(p.avatar)}" style="width:36px;height:36px;border-radius:10px;object-fit:cover;">
        <div><div style="font-weight:700;color:#f2f3f5;font-size:14px;">${esc(p.name)}</div><div style="font-size:12px;color:#949ba4;">${esc(p.pref)}</div></div>
      </div>
      <div style="font-size:13px;color:#dbdee1;line-height:1.5;margin-bottom:10px;">${esc(p.bio)}</div>
      <button class="btn-danger" id="delete-my-post" style="width:100%;padding:9px;">${esc(t('find.delete'))}</button>
    `;
    $('#delete-my-post')?.addEventListener('click', () => {
      state.myFriendPost = null;
      saveState();
      renderFriendPosts();
      toast('PublicaÃ§Ã£o apagada.', 'success');
    });
  }

  function renderFriendRecos() {
    const wrap = $('#friend-recos');
    const recos = MEMBERS.filter(m => !m.bot).slice(0,3);
    wrap.innerHTML = recos.map(m => `
      <div class="reco-item">
        <img src="${esc(m.avatar)}" alt="${esc(m.name)}">
        <div style="min-width:0;"><span class="reco-name">${esc(m.name)}</span><span class="reco-sub">${esc(m.game || m.activity || '')}</span></div>
        <button class="btn-secondary" data-reco-add="${esc(m.id)}">+</button>
      </div>
    `).join('');
  }


  function renderNotifications(filter='all') {
    const items = [
      { type:'mentions', icon:'@', title:'Luna mencionou vocÃª em #geral', text:'"@VocÃª olha esse tema que eu fiz..."', time:'hÃ¡ 5 min' },
      { type:'friends', icon:'ðŸ‘‹', title:'Rafa aceitou seu pedido de amizade', text:'Agora vocÃªs podem conversar por mensagem direta.', time:'hÃ¡ 20 min' },
      { type:'servers', icon:'ðŸŽµ', title:'Evento comeÃ§ando no EstÃºdio Musical', text:'Sala de mÃºsica ao vivo comeÃ§a em 10 minutos.', time:'hÃ¡ 1 h' },
      { type:'mentions', icon:'ðŸ’¬', title:'Theo respondeu sua mensagem', text:'"upload de 500 MB grÃ¡tis Ã© vida"', time:'hÃ¡ 2 h' },
      { type:'servers', icon:'ðŸ›¡ï¸', title:'TucanBot protegeu o servidor', text:'Spam bloqueado automaticamente em #geral. Veja os registros.', time:'hÃ¡ 3 h' },
      { type:'friends', icon:'âœ¨', title:'Nova recomendaÃ§Ã£o de amizade', text:'Mina tem interesses em comum com vocÃª: Genshin Impact, arte.', time:'hÃ¡ 4 h' }
    ].filter(i => filter==='all' || i.type===filter);
    $('#notif-list').innerHTML = items.map(i => `
      <div class="notif-item">
        <div class="notif-icon">${i.icon}</div>
        <div style="flex:1;">
          <div class="notif-title">${esc(i.title)}</div>
          <div class="notif-text">${esc(i.text)}</div>
          <div class="notif-time">${esc(i.time)}</div>
        </div>
      </div>
    `).join('');
  }

  function renderActivityFeed() {
    $('#activity-feed').innerHTML = MEMBERS.filter(m=>!m.bot).map(m => `
      <div class="activity-feed-item">
        <img src="${esc(m.avatar)}" alt="${esc(m.name)}">
        <div>
          <div class="af-name">${esc(m.name)}</div>
          <div class="af-desc">${esc(m.activity || 'Online no TucanCord')}</div>
        </div>
      </div>
    `).join('');
  }

  function renderFreeGrid() {
    const items = [
      { icon:'ðŸŽžï¸', title:'Avatar com GIF', desc:'Use GIFs animados no avatar, sem assinatura.' },
      { icon:'ðŸ–¼ï¸', title:'Banner animado', desc:'Banners estÃ¡ticos, GIFs e vÃ­deos curtos no perfil.' },
      { icon:'ðŸŽ¬', title:'Status com vÃ­deo', desc:'VÃ­deo de atÃ© 1 minuto como status, alÃ©m de texto e imagem.' },
      { icon:'ðŸŒˆ', title:'Gradientes e efeitos', desc:'Gradientes no nome, perfil, botÃµes e interface.' },
      { icon:'ðŸ˜€', title:'Emojis e figurinhas', desc:'Emojis personalizados ilimitados e figurinhas animadas.' },
      { icon:'ðŸ“¦', title:'Uploads de 500 MB', desc:'Envie arquivos grandes sem Nitro, com retomada de upload.' },
      { icon:'ðŸŽ¨', title:'Temas completos', desc:'Editor visual, CSS avanÃ§ado seguro e loja de temas.' },
      { icon:'ðŸ”Š', title:'Chamadas e tela', desc:'Voz, vÃ­deo e compartilhamento de tela com qualidade ajustÃ¡vel.' },
      { icon:'ðŸ›¡ï¸', title:'ModeraÃ§Ã£o nativa', desc:'Logs, automod, cargos automÃ¡ticos, tickets e verificaÃ§Ã£o.' },
      { icon:'ðŸŽµ', title:'MÃºsica nativa', desc:'Player estilo Jockie Music integrado, sem bot externo.' },
      { icon:'ðŸ¤', title:'Procurar amigos', desc:'Mural comunitÃ¡rio para conhecer pessoas com interesses em comum.' },
      { icon:'ðŸŒ', title:'TraduÃ§Ã£o e idiomas', desc:'Interface multilÃ­ngue e traduÃ§Ã£o de mensagens.' }
    ];
    $('#free-grid').innerHTML = items.map(i => `
      <div class="free-card">
        <div class="free-card-icon">${i.icon}</div>
        <h3>${esc(i.title)}</h3>
        <p>${esc(i.desc)}</p>
        <span class="free-badge">GRÃTIS PARA TODOS</span>
      </div>
    `).join('');
  }

  const THEME_PRESETS = [
    { id:'tucan', name:'Tucan ClÃ¡ssico', author:'TucanCord', accent:'#d4162a', accent2:'#ff6b5f', bg1:'#111114', bg2:'#18181c', bg3:'#1e1f24', preview:'linear-gradient(135deg,#6e0f18,#d4162a,#ff7a5a)' },
    { id:'neon', name:'Neon Carmesim', author:'Luna', accent:'#ff2d55', accent2:'#ff7a5a', bg1:'#0b0a10', bg2:'#151320', bg3:'#1d1a2b', preview:'linear-gradient(135deg,#2b0a2f,#ff2d55,#ff8a5a)' },
    { id:'ocean', name:'Oceano', author:'Theo', accent:'#2b8cff', accent2:'#55d6ff', bg1:'#0a1118', bg2:'#101a24', bg3:'#152233', preview:'linear-gradient(135deg,#06203a,#2b8cff,#55d6ff)' },
    { id:'forest', name:'Floresta', author:'Bia', accent:'#23a55a', accent2:'#8be0a8', bg1:'#0b1210', bg2:'#121a16', bg3:'#18231d', preview:'linear-gradient(135deg,#0f3d25,#23a55a,#8be0a8)' },
    { id:'sunset', name:'PÃ´r do Sol', author:'Rafa', accent:'#f97316', accent2:'#facc15', bg1:'#140f0b', bg2:'#1d1610', bg3:'#261d15', preview:'linear-gradient(135deg,#7c2d12,#f97316,#facc15)' },
    { id:'violet', name:'Violeta', author:'Mina', accent:'#8b5cf6', accent2:'#d946ef', bg1:'#100d16', bg2:'#171322', bg3:'#1f1930', preview:'linear-gradient(135deg,#3b1d6b,#8b5cf6,#d946ef)' }
  ];

  function renderThemeGallery() {
    $('#theme-gallery').innerHTML = THEME_PRESETS.map(th => `
      <div class="theme-card">
        <div class="theme-preview" style="background:${th.preview};">
          <div style="position:absolute;inset:0;display:flex;align-items:flex-end;padding:12px;background:linear-gradient(transparent,rgba(0,0,0,.45));">
            <span style="font-size:12px;font-weight:700;color:#fff;">${esc(th.name)}</span>
          </div>
        </div>
        <div class="theme-card-body">
          <div class="theme-card-name">${esc(th.name)}</div>
          <div class="theme-card-meta">por ${esc(th.author)} â€¢ Gratuito</div>
          <div class="theme-card-actions">
            <button class="btn-primary" data-install-theme="${th.id}">Instalar</button>
            <button class="btn-secondary" data-preview-theme="${th.id}">PrÃ©via</button>
          </div>
        </div>
      </div>
    `).join('') + `
      <div class="theme-card" style="display:flex;flex-direction:column;justify-content:center;align-items:center;padding:30px;text-align:center;min-height:240px;border-style:dashed;">
        <div style="font-size:34px;margin-bottom:10px;">ðŸŽ¨</div>
        <div class="theme-card-name" style="margin-bottom:8px;">Crie seu prÃ³prio tema</div>
        <div class="theme-card-meta" style="margin-bottom:14px;">Use o editor visual ou CSS avanÃ§ado seguro.</div>
        <button class="btn-secondary" id="open-theme-editor">Abrir editor</button>
      </div>`;
  }

  function installTheme(id) {
    const th = THEME_PRESETS.find(x=>x.id===id);
    if (!th) return;
    state.theme.accent = th.accent;
    state.theme.accent2 = th.accent2;
    state.theme.bgTertiary = th.bg1;
    state.theme.bgSecondary = th.bg2;
    state.theme.bgPrimary = th.bg3;
    applyTheme();
    saveState();
    toast(`Tema "${th.name}" instalado!`, 'success');
  }


  // ==================== SETTINGS ====================
  const SETTINGS_PANELS = {
    account() {
      return `
        <h1 class="settings-h1">${esc(t('settings.account'))}</h1>
        <p class="settings-sub">Gerencie suas informaÃ§Ãµes, conta e preferÃªncias bÃ¡sicas.</p>
        <div class="account-card">
          <div class="account-banner" style="background:${esc(state.user.bannerType==='gradient'?state.user.banner:'linear-gradient(120deg,#8f0f1d,#d4162a,#ff7a5a)')};${state.user.bannerType==='image'?`background-image:url('${esc(state.user.banner)}');background-size:cover;background-position:center;`:''}"></div>
          <div class="account-card-body">
            <img class="account-card-avatar" src="${esc(state.user.avatar)}" alt="avatar">
            <div>
              <div class="account-card-name">${esc(state.user.name)}</div>
              <div class="account-card-tag">@${esc(state.user.username)} #${esc(state.user.discriminator)}</div>
            </div>
            <button class="btn-primary" id="open-profile-editor">${esc(t('settings.profile'))}</button>
          </div>
          <div class="account-fields">
            <div class="account-field"><div><div class="account-field-label">Nome de exibiÃ§Ã£o</div><div class="account-field-val">${esc(state.user.name)}</div></div><button class="btn-secondary" data-edit-field="name">${esc(t('common.edit'))}</button></div>
            <div class="account-field"><div><div class="account-field-label">Nome de usuÃ¡rio</div><div class="account-field-val">@${esc(state.user.username)}</div></div><button class="btn-secondary" data-edit-field="username">${esc(t('common.edit'))}</button></div>
            <div class="account-field"><div><div class="account-field-label">E-mail</div><div class="account-field-val">${esc(maskEmail(state.user.email))}</div></div><button class="btn-secondary" data-edit-field="email">${esc(t('common.edit'))}</button></div>
            <div class="account-field"><div><div class="account-field-label">Telefone</div><div class="account-field-val">${esc(state.user.phone || 'NÃ£o adicionado')}</div></div><button class="btn-secondary" data-edit-field="phone">${esc(t('common.edit'))}</button></div>
          </div>
        </div>
        <div class="settings-section">
          <h3>Status personalizado</h3>
          <div class="setting-row stack">
            <div class="setting-label">Defina seu status</div>
            <div class="setting-desc">Texto, emoji, imagem, GIF ou vÃ­deo de atÃ© 1 minuto (demo local).</div>
            <div class="inline-fields" style="margin-top:10px;">
              <label class="field" style="flex:2;min-width:220px;"><span>Status</span><input class="setting-input" id="custom-status-input" value="${esc(state.user.customStatus||'')}" placeholder="O que vocÃª estÃ¡ fazendo?"></label>
              <label class="field" style="flex:1;min-width:160px;"><span>PresenÃ§a</span>
                <select class="setting-select" id="presence-select" style="width:100%;">
                  <option value="online" ${state.user.status==='online'?'selected':''}>Online</option>
                  <option value="idle" ${state.user.status==='idle'?'selected':''}>Ausente</option>
                  <option value="dnd" ${state.user.status==='dnd'?'selected':''}>NÃ£o perturbe</option>
                  <option value="offline" ${state.user.status==='offline'?'selected':''}>InvisÃ­vel</option>
                </select>
              </label>
            </div>
            <div style="margin-top:10px;"><button class="btn-primary" id="save-status-btn">${esc(t('common.save'))}</button></div>
          </div>
        </div>`;
    },
    profile() {
      return `
        <h1 class="settings-h1">${esc(t('settings.profile'))}</h1>
        <p class="settings-sub">Personalize seu perfil: avatar (inclusive GIF), banner, biografia, gradientes, efeitos, cores do nome e abas.</p>
        <div class="settings-section">
          <h3>Identidade visual do perfil</h3>
          <div class="inline-fields">
            <label class="field"><span>Nome de exibiÃ§Ã£o</span><input class="setting-input" id="prof-name" value="${esc(state.user.name)}"></label>
            <label class="field"><span>Pronomes</span><input class="setting-input" id="prof-pronouns" value="${esc(state.user.pronouns||'')}" placeholder="ele/dele"></label>
          </div>
          <div class="field" style="margin-top:12px;"><span>Biografia</span><textarea class="setting-textarea" id="prof-bio" placeholder="Fale sobre vocÃª...">${esc(state.user.bio||'')}</textarea></div>
          <div class="inline-fields" style="margin-top:12px;">
            <label class="field"><span>URL do avatar (imagem/GIF)</span><input class="setting-input" id="prof-avatar" value="${esc(state.user.avatar)}" placeholder="https://..."></label>
            <label class="field"><span>Cor do nome</span><input class="setting-color" id="prof-name-color" type="color" value="${esc(state.user.nameColor||'#ffffff')}" style="width:100%;height:42px;"></label>
          </div>
          <div class="inline-fields" style="margin-top:12px;">
            <label class="field"><span>Banner (URL de imagem/GIF) ou deixe vazio para usar gradiente</span><input class="setting-input" id="prof-banner" value="${esc(state.user.bannerType==='image'?state.user.banner:'')}" placeholder="https://... (imagem/GIF)"></label>
          </div>
          <div class="setting-row" style="padding-top:14px;">
            <div><div class="setting-label">Efeito de perfil</div><div class="setting-desc">Bordas animadas, brilho, partÃ­culas e molduras (visual).</div></div>
            <div class="setting-control"><select class="setting-select" id="prof-effect"><option value="none">Nenhum</option><option value="glow">Brilho</option><option value="neon">Neon</option><option value="sparkle">PartÃ­culas</option></select></div>
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-primary" id="save-profile-btn">${esc(t('common.save'))}</button>
            <button class="btn-secondary" id="preview-profile-btn">PrÃ©-visualizar perfil</button>
          </div>
        </div>
        <div class="settings-section">
          <h3>Abas do perfil</h3>
          <p class="setting-desc" style="margin-bottom:10px;">Organize seu perfil com abas como Sobre mim, Redes sociais, Jogos, MÃºsica, Galeria, Amigos e Atividades.</p>
          <div id="profile-tabs-editor" class="pill-row"></div>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <input class="setting-input" id="new-profile-tab" placeholder="Nova aba..." style="max-width:260px;">
            <button class="btn-secondary" id="add-profile-tab">Adicionar aba</button>
          </div>
        </div>
        <div class="settings-section">
          <h3>PrÃ©via</h3>
          <div id="profile-preview-card"></div>
        </div>`;
    },
    personalization() {
      return `
        <h1 class="settings-h1">${esc(t('settings.personalization'))}</h1>
        <p class="settings-sub">Ajuste cores, gradientes, fontes e detalhes da interface. Tudo em tempo real.</p>
        <div class="settings-section">
          <h3>Cores</h3>
          <div class="inline-fields">
            <label class="field"><span>Cor principal (accent)</span><input type="color" class="setting-color" id="th-accent" value="${esc(state.theme.accent)}" style="width:100%;height:42px;"></label>
            <label class="field"><span>Cor secundÃ¡ria</span><input type="color" class="setting-color" id="th-accent2" value="${esc(state.theme.accent2)}" style="width:100%;height:42px;"></label>
            <label class="field"><span>Cor das mensagens</span><input type="color" class="setting-color" id="th-msg" value="${esc(state.theme.msgColor)}" style="width:100%;height:42px;"></label>
          </div>
          <div class="inline-fields" style="margin-top:12px;">
            <label class="field"><span>Cor dos nomes</span><input type="color" class="setting-color" id="th-name" value="${esc(state.theme.nameColor)}" style="width:100%;height:42px;"></label>
            <label class="field"><span>Cor dos canais</span><input type="color" class="setting-color" id="th-channel" value="${esc(state.theme.channelColor)}" style="width:100%;height:42px;"></label>
            <label class="field"><span>Fundo principal</span><input type="color" class="setting-color" id="th-bg" value="${esc(state.theme.bgPrimary)}" style="width:100%;height:42px;"></label>
          </div>
          <div style="margin-top:14px;"><button class="btn-primary" id="save-theme-colors">${esc(t('common.save'))}</button> <button class="btn-secondary" id="reset-theme-colors">Restaurar padrÃ£o</button></div>
        </div>
        <div class="settings-section">
          <h3>Fontes e densidade</h3>
          <div class="setting-row"><div><div class="setting-label">Fonte da interface</div><div class="setting-desc">Escolha uma fonte para o app.</div></div><div class="setting-control"><select class="setting-select" id="th-font">
            <option value="'Inter', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif">Inter (padrÃ£o)</option>
            <option value="'Poppins', system-ui, sans-serif">Poppins</option>
            <option value="'JetBrains Mono', ui-monospace, monospace">JetBrains Mono</option>
            <option value="Georgia, 'Times New Roman', serif">Serif clÃ¡ssica</option>
            <option value="'Trebuchet MS', system-ui, sans-serif">Trebuchet</option>
          </select></div></div>
          <div class="setting-row"><div><div class="setting-label">Tamanho das mensagens</div><div class="setting-desc">Ajuste o tamanho do texto do chat.</div></div><div class="setting-control"><input type="range" class="setting-range" id="th-fontsize" min="13" max="20" value="${esc(state.theme.fontSize)}"></div></div>
          <div class="setting-row"><div><div class="setting-label">Raio dos cantos</div><div class="setting-desc">De quadrado a bem arredondado.</div></div><div class="setting-control"><input type="range" class="setting-range" id="th-radius" min="0" max="20" value="${esc(state.theme.radius)}"></div></div>
        </div>
        <div class="settings-section">
          <h3>Gradientes na interface</h3>
          <div class="setting-row"><div><div class="setting-label">Ativar gradientes</div><div class="setting-desc">Aplica gradientes em destaques, botÃµes e perfis.</div></div><div class="setting-control"><button class="toggle ${state.theme.gradientUI?'on':''}" id="toggle-gradient-ui"></button></div></div>
        </div>`;
    },
    appearance() {
      const wallpapers = [
        { id:'none', name:'Nenhum', value:'none', css:'linear-gradient(135deg,#1a1b20,#2b2d31)' },
        { id:'crimson', name:'Carmesim', value:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&q=70&auto=format&fit=crop', css:"url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400&q=50&auto=format&fit=crop') center/cover" },
        { id:'city', name:'Cidade', value:'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=70&auto=format&fit=crop', css:"url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&q=50&auto=format&fit=crop') center/cover" },
        { id:'forest', name:'Floresta', value:'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=70&auto=format&fit=crop', css:"url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=50&auto=format&fit=crop') center/cover" },
        { id:'space', name:'EspaÃ§o', value:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=70&auto=format&fit=crop', css:"url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=50&auto=format&fit=crop') center/cover" },
        { id:'sunset', name:'PÃ´r do sol', value:'https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=1200&q=70&auto=format&fit=crop', css:"url('https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=400&q=50&auto=format&fit=crop') center/cover" }
      ];
      return `
        <h1 class="settings-h1">${esc(t('settings.appearance'))}</h1>
        <p class="settings-sub">Temas prontos, papel de parede por conversa/app, transparÃªncia e editor avanÃ§ado seguro.</p>
        <div class="settings-section">
          <h3>Temas prontos</h3>
          <div class="theme-swatches">
            ${THEME_PRESETS.map(th => `<div style="text-align:center;"><button class="swatch ${state.theme.accent===th.accent && state.theme.bgPrimary===th.bg3?'active':''}" data-apply-theme="${th.id}" style="background:${th.preview};" title="${esc(th.name)}"></button><div class="swatch-label">${esc(th.name.split(' ')[0])}</div></div>`).join('')}
          </div>
        </div>
        <div class="settings-section">
          <h3>Wallpaper do app/conversa</h3>
          <p class="setting-desc" style="margin-bottom:10px;">Escolha um papel de parede. VocÃª tambÃ©m pode colar uma URL de imagem/GIF.</p>
          <div class="wallpaper-grid">
            ${wallpapers.map(w => `<button class="wallpaper-option ${state.theme.wallpaper===w.value?'active':''}" data-wallpaper="${esc(w.value)}" style="background:${w.css};"><span>${esc(w.name)}</span></button>`).join('')}
          </div>
          <div class="inline-fields" style="margin-top:14px;">
            <label class="field" style="flex:2;"><span>URL personalizada (imagem/GIF)</span><input class="setting-input" id="custom-wallpaper-url" placeholder="https://..." value="${esc(state.theme.wallpaper && state.theme.wallpaper!=='none' && !wallpapers.find(w=>w.value===state.theme.wallpaper)?state.theme.wallpaper:'')}"></label>
            <label class="field" style="flex:1;"><span>Opacidade</span><input type="range" class="setting-range" id="wallpaper-opacity" min="0" max="60" value="${Math.round(state.theme.wallpaperOpacity*100)}" style="width:100%;"></label>
          </div>
          <div style="margin-top:10px;"><button class="btn-secondary" id="apply-custom-wallpaper">Aplicar wallpaper personalizado</button></div>
        </div>
        <div class="settings-section">
          <h3>Editor avanÃ§ado de temas (CSS seguro)</h3>
          <p class="setting-desc" style="margin-bottom:10px;">Personalize com CSS seguro. <strong>@import</strong>, <strong>javascript:</strong> e <strong>expression()</strong> sÃ£o bloqueados. Use variÃ¡veis como <span class="kbd">--accent</span>, <span class="kbd">--bg-primary</span>, <span class="kbd">--msg-color</span>.</p>
          <textarea class="setting-textarea" id="custom-css-input" style="min-height:160px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;" placeholder="/* Exemplo */\n:root { --accent: #ff3b4f; }\n.message-group:hover { background: rgba(255,255,255,0.03); }">${esc(state.theme.customCSS||'')}</textarea>
          <div style="margin-top:10px;display:flex;gap:10px;"><button class="btn-primary" id="save-custom-css">${esc(t('common.save'))}</button><button class="btn-secondary" id="clear-custom-css">Limpar CSS</button></div>
        </div>
        <div class="settings-section">
          <h3>Compartilhar tema</h3>
          <p class="setting-desc" style="margin-bottom:10px;">Exporte seu tema atual como JSON para compartilhar na comunidade.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;"><button class="btn-secondary" id="export-theme-btn">Exportar tema</button><button class="btn-secondary" id="import-theme-btn">Importar tema</button></div>
        </div>`;
    },
    language() {
      return `
        <h1 class="settings-h1">${esc(t('settings.language'))}</h1>
        <p class="settings-sub">O idioma altera toda a interface imediatamente. Todos os textos, menus, botÃµes e configuraÃ§Ãµes sÃ£o traduzidos.</p>
        <div class="settings-section">
          <h3>Select your language</h3>
          <div class="field" style="max-width:420px;">
            <span>Idioma da interface</span>
            <select class="setting-select" id="settings-language-select" style="width:100%;">
              ${LANGS.map(l => `<option value="${l.code}" ${state.lang===l.code?'selected':''}>${esc(l.name)}</option>`).join('')}
            </select>
          </div>
          <p class="small-note" style="margin-top:12px;">Arquitetura preparada para adicionar centenas de idiomas no futuro. Idioma atual: <strong>${esc((LANGS.find(l=>l.code===state.lang)||{}).name||state.lang)}</strong>.</p>
        </div>`;
    },
    notifications() { return togglePanel(t('settings.notifications'), 'Controle como e quando vocÃª recebe notificaÃ§Ãµes.', [
      ['NotificaÃ§Ãµes ativadas','Receber notificaÃ§Ãµes do TucanCord.','notifications.enabled'],
      ['MenÃ§Ãµes','Notificar quando alguÃ©m mencionar vocÃª.','notifications.mentions'],
      ['Mensagens diretas','Notificar novas DMs.','notifications.dms'],
      ['Pings de servidor','Notificar @everyone e @here.','notifications.serverPings'],
      ['Sons de notificaÃ§Ã£o','Tocar sons ao receber notificaÃ§Ãµes.','notifications.sounds'],
      ['NotificaÃ§Ãµes na Ã¡rea de trabalho','Mostrar notificaÃ§Ãµes do sistema (demo).','notifications.desktop']
    ]); },
    sounds() {
      return `
        <h1 class="settings-h1">${esc(t('settings.sounds'))}</h1>
        <p class="settings-sub">Personalize sons de notificaÃ§Ãµes, chamadas e eventos. VocÃª pode usar sons prÃ³prios de atÃ© 5 segundos (gratuito).</p>
        <div class="settings-section">
          <h3>Sons do app</h3>
          ${soundRow('Som de notificaÃ§Ã£o','notifSound', ['Pop suave','Sino','Digital','Tucan','Silencioso'])}
          ${soundRow('Som de menÃ§Ã£o','mentionSound', ['Ping Tucan','Sino duplo','Pop','Silencioso'])}
          ${soundRow('Entrada em chamada','callJoinSound', ['Entrada suave','Boop','Porta','Silencioso'])}
          ${soundRow('SaÃ­da de chamada','callLeaveSound', ['SaÃ­da suave','Boop baixo','Porta','Silencioso'])}
          <div class="setting-row"><div><div class="setting-label">Enviar som personalizado (atÃ© 5s)</div><div class="setting-desc">Gratuito. Respeita volume e privacidade.</div></div><div class="setting-control"><button class="btn-secondary" id="upload-sound-btn">Enviar som</button></div></div>
        </div>`;
    },
    privacy() { return togglePanel(t('settings.privacy'), 'Controle quem pode interagir com vocÃª e o que Ã© visÃ­vel.', [
      ['Permitir DMs de membros de servidores','Receber mensagens diretas de pessoas que compartilham servidor.','privacy.dmFromServers'],
      ['Permitir pedidos de amizade de todos','Qualquer pessoa pode te enviar pedido.','privacy.friendRequestsAll'],
      ['Mostrar atividade em tempo real','Mostrar o que vocÃª estÃ¡ ouvindo/jogando (com autorizaÃ§Ã£o).','privacy.showActivity'],
      ['Mostrar Spotify no perfil','Exibir status do Spotify quando conectado.','privacy.showSpotify'],
      ['ConfirmaÃ§Ãµes de leitura','Permitir que vejam quando vocÃª leu mensagens.','privacy.readReceipts'],
      ['Permitir menÃ§Ãµes','Permitir que outros usuÃ¡rios mencionem vocÃª.','privacy.allowMentions']
    ]); },
    security() {
      const sessions = state.security.sessions.map(s => `
        <div class="log-row" style="align-items:center;">
          <div class="log-icon">ðŸ’»</div>
          <div style="flex:1;"><div class="log-text"><strong>${esc(s.device)}</strong> ${s.now?'<span class="badge-new">ATUAL</span>':''}</div><div class="log-meta">${esc(s.where)} â€¢ ${s.active?'Ativa':'Encerrada'}</div></div>
          ${!s.now ? `<button class="btn-secondary" data-end-session="${esc(s.id)}">Encerrar</button>` : ''}
        </div>`).join('');
      return `
        <h1 class="settings-h1">${esc(t('settings.security'))}</h1>
        <p class="settings-sub">Proteja sua conta com 2FA, sessÃµes ativas e controles de seguranÃ§a.</p>
        <div class="settings-section">
          <h3>AutenticaÃ§Ã£o</h3>
          <div class="setting-row"><div><div class="setting-label">AutenticaÃ§Ã£o em dois fatores (2FA)</div><div class="setting-desc">Adicione uma camada extra de proteÃ§Ã£o Ã  sua conta.</div></div><div class="setting-control"><button class="toggle ${state.security.twoFactor?'on':''}" data-toggle="security.twoFactor"></button></div></div>
          <div class="setting-row"><div><div class="setting-label">E-mail verificado</div><div class="setting-desc">Seu e-mail foi verificado.</div></div><div class="setting-control"><span style="color:#57d68d;font-weight:700;">${state.security.emailVerified?'âœ“ Verificado':'Pendente'}</span></div></div>
        </div>
        <div class="settings-section">
          <h3>SessÃµes ativas</h3>
          <div class="log-list">${sessions}</div>
        </div>`;
    },
    connections() {
      const conn = (key, name, icon, color) => `
        <div class="setting-row">
          <div style="display:flex;gap:12px;align-items:center;"><div style="width:40px;height:40px;border-radius:10px;background:${color};display:flex;align-items:center;justify-content:center;font-size:20px;">${icon}</div><div><div class="setting-label">${name}</div><div class="setting-desc">${state.user.connections[key] ? 'Conectado â€” sincronizaÃ§Ã£o autorizada.' : 'NÃ£o conectado. ConexÃ£o opcional e com autorizaÃ§Ã£o.'}</div></div></div>
          <div class="setting-control"><button class="btn-secondary" data-connect="${key}">${state.user.connections[key] ? 'Desconectar' : 'Conectar'}</button></div>
        </div>`;
      return `
        <h1 class="settings-h1">${esc(t('settings.connections'))}</h1>
        <p class="settings-sub">Conecte plataformas ao seu perfil. Sempre opcional e com autorizaÃ§Ã£o do usuÃ¡rio.</p>
        <div class="settings-section">
          ${conn('spotify','Spotify','ðŸŽµ','#1db954')}
          ${conn('youtube','YouTube','â–¶ï¸','#ff0000')}
          ${conn('tiktok','TikTok','ðŸŽ¬','#111111')}
        </div>
        <div class="settings-section">
          <h3>Como funciona</h3>
          <p class="setting-desc">Ao conectar, vocÃª pode mostrar atividades (como mÃºsica no Spotify) no perfil e no status, conforme suas configuraÃ§Ãµes de privacidade. VocÃª pode desconectar a qualquer momento.</p>
        </div>`;
    },
    friends() {
      return `
        <h1 class="settings-h1">${esc(t('settings.friends'))}</h1>
        <p class="settings-sub">Gerencie pedidos de amizade, mural e recomendaÃ§Ãµes.</p>
        <div class="settings-section">
          <h3>Pedidos e privacidade</h3>
          <div class="setting-row"><div><div class="setting-label">Quem pode te adicionar</div><div class="setting-desc">Controle quem pode enviar pedidos de amizade.</div></div><div class="setting-control"><select class="setting-select" id="friend-privacy"><option>Todos</option><option>Amigos de amigos</option><option>Membros de servidores</option><option>NinguÃ©m</option></select></div></div>
          <div class="setting-row"><div><div class="setting-label">Mostrar no mural "Procurar amigos"</div><div class="setting-desc">Sua publicaÃ§Ã£o sÃ³ aparece se vocÃª criar uma.</div></div><div class="setting-control"><span style="color:#b5bac1;font-size:13px;">${state.myFriendPost?'PublicaÃ§Ã£o ativa':'Sem publicaÃ§Ã£o'}</span></div></div>
        </div>
        <div class="settings-section">
          <h3>RecomendaÃ§Ãµes de amigos</h3>
          <p class="setting-desc">Baseadas em interesses, jogos, idiomas e comunidades em comum â€” respeitando sua privacidade.</p>
          <div style="margin-top:12px;">${renderFriendRecosHTML()}</div>
        </div>`;
    },
    voice() {
      return `
        <h1 class="settings-h1">${esc(t('settings.voice'))}</h1>
        <p class="settings-sub">Configure voz, vÃ­deo, cÃ¢mera, compartilhamento de tela e qualidade. Chamadas funcionam globalmente, sem restriÃ§Ã£o geogrÃ¡fica.</p>
        <div class="settings-section">
          <h3>Ãudio</h3>
          <div class="setting-row"><div><div class="setting-label">Volume do microfone</div><div class="setting-desc">Ajuste o ganho de entrada.</div></div><div class="setting-control"><input type="range" class="setting-range" id="voice-input" min="0" max="100" value="${state.voice.inputGain}"></div></div>
          <div class="setting-row"><div><div class="setting-label">Volume de saÃ­da</div><div class="setting-desc">Volume geral das chamadas.</div></div><div class="setting-control"><input type="range" class="setting-range" id="voice-output" min="0" max="100" value="${state.voice.outputVol}"></div></div>
          ${toggleRow('SupressÃ£o de ruÃ­do','Reduz ruÃ­dos de fundo automaticamente.','voice.noiseSuppression')}
          ${toggleRow('Cancelamento de eco','Evita eco durante chamadas.','voice.echoCancel')}
          ${toggleRow('Controle automÃ¡tico de ganho','Ajusta o microfone automaticamente.','voice.autoGain')}
        </div>
        <div class="settings-section">
          <h3>VÃ­deo e tela</h3>
          <div class="setting-row"><div><div class="setting-label">Qualidade de vÃ­deo/tela</div><div class="setting-desc">AjustÃ¡vel conforme sua conexÃ£o.</div></div><div class="setting-control"><select class="setting-select" id="voice-quality"><option ${state.voice.quality==='PadrÃ£o'?'selected':''}>PadrÃ£o</option><option ${state.voice.quality==='Alta'?'selected':''}>Alta</option><option ${state.voice.quality==='Muito alta'?'selected':''}>Muito alta</option></select></div></div>
          <div class="setting-row"><div><div class="setting-label">CÃ¢mera</div><div class="setting-desc">Selecione o dispositivo de cÃ¢mera.</div></div><div class="setting-control"><select class="setting-select" id="voice-camera"><option>PadrÃ£o</option><option>CÃ¢mera frontal</option><option>CÃ¢mera traseira</option></select></div></div>
          <p class="small-note">Recursos disponÃ­veis: chamadas de vÃ­deo, compartilhamento de tela/janela/app, efeitos de voz e cÃ¢mera, fundos virtuais e atividades compartilhadas. Tudo grÃ¡tis.</p>
        </div>`;
    },
    chat() {
      return `
        <h1 class="settings-h1">${esc(t('settings.chat'))}</h1>
        <p class="settings-sub">Mensagens, arquivos, mÃ­dia e prÃ©-visualizaÃ§Ãµes.</p>
        <div class="settings-section">
          <h3>Arquivos e mÃ­dia</h3>
          <div class="setting-row"><div><div class="setting-label">Limite de upload</div><div class="setting-desc">No TucanCord, todos podem enviar arquivos de atÃ© <strong>500 MB</strong>.</div></div><div class="setting-control"><span style="color:#57d68d;font-weight:800;">500 MB â€¢ GRÃTIS</span></div></div>
          <div class="setting-row"><div><div class="setting-label">PrÃ©-visualizaÃ§Ã£o de mÃ­dia</div><div class="setting-desc">Mostrar prÃ©vias de vÃ­deos, imagens, GIFs e documentos.</div></div><div class="setting-control"><button class="toggle on" data-demo-toggle></button></div></div>
          <div class="setting-row"><div><div class="setting-label">Retomada de upload</div><div class="setting-desc">Uploads interrompidos podem ser retomados automaticamente (suportado pela arquitetura).</div></div><div class="setting-control"><button class="toggle on" data-demo-toggle></button></div></div>
          <div class="setting-row"><div><div class="setting-label">Galeria de mÃ­dias</div><div class="setting-desc">Veja todas as mÃ­dias compartilhadas em cada conversa/servidor.</div></div><div class="setting-control"><button class="btn-secondary" id="open-media-gallery">Abrir galeria</button></div></div>
        </div>
        <div class="settings-section">
          <h3>TraduÃ§Ã£o</h3>
          <div class="setting-row"><div><div class="setting-label">TraduÃ§Ã£o automÃ¡tica</div><div class="setting-desc">Detecta idioma e oferece traduÃ§Ã£o mantendo o texto original.</div></div><div class="setting-control"><button class="toggle on" data-demo-toggle></button></div></div>
          <p class="small-note">Use o botÃ£o de traduÃ§Ã£o no chat ou o menu de contexto da mensagem para traduzir.</p>
        </div>`;
    },
    keybinds() {
      return `
        <h1 class="settings-h1">${esc(t('settings.keybinds'))}</h1>
        <p class="settings-sub">Atalhos para navegar mais rÃ¡pido.</p>
        <div class="settings-section">
          ${keybindRow('Abrir configuraÃ§Ãµes','Ctrl + ,')}
          ${keybindRow('Buscar','Ctrl + K')}
          ${keybindRow('Alternar lista de membros','Ctrl + U')}
          ${keybindRow('Mutar microfone','Ctrl + Shift + M')}
          ${keybindRow('Mutar Ã¡udio','Ctrl + Shift + D')}
          ${keybindRow('Enviar mensagem','Enter')}
          ${keybindRow('Nova linha','Shift + Enter')}
        </div>`;
    },
    accessibility() {
      return togglePanel(t('settings.accessibility'), 'OpÃ§Ãµes para tornar o TucanCord mais confortÃ¡vel para todos.', [
        ['Reduzir animaÃ§Ãµes','Diminui animaÃ§Ãµes e efeitos de movimento.','_demo.anim'],
        ['Contraste aumentado','Aumenta o contraste de textos e elementos.','_demo.contrast'],
        ['Mostrar indicador de foco','Destaca elementos focados pelo teclado.','_demo.focus']
      ], true);
    },
    advanced() {
      return `
        <h1 class="settings-h1">${esc(t('settings.advanced'))}</h1>
        <p class="settings-sub">Ferramentas avanÃ§adas para usuÃ¡rios avanÃ§ados.</p>
        <div class="settings-section">
          <h3>Ferramentas</h3>
          <div class="setting-row"><div><div class="setting-label">Criador de figurinhas</div><div class="setting-desc">Recorte, remova fundo e crie figurinhas (inclusive animadas).</div></div><div class="setting-control"><button class="btn-secondary" id="open-sticker-creator">Abrir</button></div></div>
          <div class="setting-row"><div><div class="setting-label">Editor de GIFs e imagens</div><div class="setting-desc">Corte vÃ­deos, adicione texto, stickers e efeitos.</div></div><div class="setting-control"><button class="btn-secondary" id="open-gif-editor">Abrir</button></div></div>
          <div class="setting-row"><div><div class="setting-label">Editor avanÃ§ado de temas</div><div class="setting-desc">CSS seguro com variÃ¡veis do TucanCord.</div></div><div class="setting-control"><button class="btn-secondary" data-goto-settings="appearance">Abrir</button></div></div>
          <div class="setting-row"><div><div class="setting-label">Ferramentas da Loritta (nativas)</div><div class="setting-desc">DiversÃ£o, economia virtual, imagens, rankings e utilidades â€” sem adicionar bot.</div></div><div class="setting-control"><button class="btn-secondary" id="open-loritta-tools">Abrir</button></div></div>
        </div>
        <div class="settings-section">
          <h3>Modo desenvolvedor</h3>
          ${toggleRow('Modo desenvolvedor','Mostra IDs e opÃ§Ãµes extras.','_demo.dev', true)}
        </div>`;
    },
    'srv-overview'() {
      const s = getServer();
      return `
        <h1 class="settings-h1">VisÃ£o geral do servidor</h1>
        <p class="settings-sub">Gerencie o servidor <strong>${esc(s.name)}</strong>.</p>
        <div class="account-card" style="margin-bottom:20px;">
          <div class="account-banner" style="background:${esc(s.banner)};"></div>
          <div class="account-card-body" style="padding-left:24px;"><div><div class="account-card-name">${esc(s.name)}</div><div class="account-card-tag">${esc(s.desc)}</div></div><button class="btn-secondary" id="edit-server-banner">Alterar banner</button></div>
        </div>
        <div class="settings-section">
          <h3>PersonalizaÃ§Ã£o do servidor (grÃ¡tis)</h3>
          <div class="setting-row"><div><div class="setting-label">Banner do servidor</div><div class="setting-desc">Banner estÃ¡tico, animado ou personalizado. Gratuito para todos.</div></div><div class="setting-control"><button class="btn-secondary" id="srv-banner-btn">Configurar</button></div></div>
          <div class="setting-row"><div><div class="setting-label">Ãcone animado do servidor</div><div class="setting-desc">Use GIF, animaÃ§Ãµes e efeitos especiais. Gratuito.</div></div><div class="setting-control"><button class="btn-secondary" id="srv-icon-btn">Configurar</button></div></div>
          <div class="setting-row"><div><div class="setting-label">Canais</div><div class="setting-desc">Crie canais de texto, voz, vÃ­deo, anÃºncios, fÃ³rum, galeria, sugestÃµes e eventos. Limites generosos (dobro do padrÃ£o tradicional).</div></div><div class="setting-control"><button class="btn-secondary" id="srv-channels-btn">Gerenciar canais</button></div></div>
        </div>`;
    },
    'srv-roles'() {
      const roles = [
        {name:'Admin', color:'#f23f43', members:1}, {name:'Moderador', color:'#5865f2', members:2}, {name:'Criador de temas', color:'#eb459e', members:4}, {name:'DJ', color:'#23a55a', members:8}, {name:'Membro', color:'#b5bac1', members:120}
      ];
      return `
        <h1 class="settings-h1">Cargos e automaÃ§Ã£o</h1>
        <p class="settings-sub">Gerencie cargos, permissÃµes detalhadas e cargos automÃ¡ticos.</p>
        <div class="settings-section">
          <h3>Cargos</h3>
          <div class="role-list">${roles.map(r=>`<div class="role-row"><span class="role-dot" style="background:${r.color}"></span><span class="role-name" style="color:${r.color}">${esc(r.name)}</span><span class="role-meta">${r.members} membros</span><button class="btn-ghost" data-demo-edit-role="${esc(r.name)}">Editar</button></div>`).join('')}</div>
          <div style="margin-top:12px;"><button class="btn-secondary" id="add-role-btn">+ Criar cargo</button></div>
        </div>
        <div class="settings-section">
          <h3>Cargos automÃ¡ticos</h3>
          <p class="setting-desc" style="margin-bottom:12px;">Atribua cargos automaticamente por entrada, reaÃ§Ã£o, atividade, nÃ­vel, tempo no servidor e outras condiÃ§Ãµes.</p>
          <div class="automation-list">
            ${autoCard('Cargo ao entrar','Atribui "Membro" quando alguÃ©m entra no servidor.','Ativado')}
            ${autoCard('Cargo por reaÃ§Ã£o','DÃ¡ o cargo "DJ" ao reagir com ðŸŽµ no #regras.','Ativado')}
            ${autoCard('Cargo por nÃ­vel','DÃ¡ o cargo "Veterano" ao alcanÃ§ar nÃ­vel 10.','Ativado')}
          </div>
          <div style="margin-top:12px;"><button class="btn-secondary" id="add-auto-role">+ Nova regra automÃ¡tica</button></div>
        </div>
        <div class="settings-section">
          <h3>PermissÃµes avanÃ§adas</h3>
          <p class="setting-desc">PermissÃµes detalhadas por cargo, canal, categoria, usuÃ¡rio e funÃ§Ã£o administrativa. Configure quem pode gerenciar canais, mensagens, membros, eventos, cargos e logs.</p>
        </div>`;
    },
    'srv-moderation'() {
      return `
        <h1 class="settings-h1">ModeraÃ§Ã£o e seguranÃ§a</h1>
        <p class="settings-sub">Ferramentas nativas de moderaÃ§Ã£o â€” sem precisar de bots externos.</p>
        <div class="settings-section">
          <h3>ModeraÃ§Ã£o automÃ¡tica (Automod)</h3>
          ${toggleRow('Filtro de spam','Bloqueia mensagens repetidas e flood.','_demo.spam',true)}
          ${toggleRow('Filtro de links suspeitos','Bloqueia links maliciosos e domÃ­nios suspeitos.','_demo.links',true)}
          ${toggleRow('Filtro de palavras bloqueadas','Remove mensagens com palavras proibidas.','_demo.words',true)}
          ${toggleRow('Anti-menÃ§Ãµes em massa','Bloqueia mensagens com menÃ§Ãµes excessivas.','_demo.mentions',true)}
          ${toggleRow('ProteÃ§Ã£o contra raids','Detecta entradas suspeitas em massa.','_demo.raid',true)}
        </div>
        <div class="settings-section">
          <h3>AdvertÃªncias e puniÃ§Ãµes</h3>
          <div class="automation-list">
            ${autoCard('3 advertÃªncias â†’ SilÃªncio 1h','Silencia automaticamente apÃ³s 3 advertÃªncias.','Ativado')}
            ${autoCard('5 advertÃªncias â†’ Banimento temporÃ¡rio (24h)','Bane temporariamente apÃ³s 5 advertÃªncias.','Ativado')}
          </div>
          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;"><button class="btn-secondary" id="add-punishment-rule">+ Nova regra</button><button class="btn-secondary" id="open-warns">Ver advertÃªncias</button></div>
        </div>
        <div class="settings-section">
          <h3>Painel unificado</h3>
          <p class="setting-desc">Esta central reÃºne moderaÃ§Ã£o, cargos, logs, automaÃ§Ãµes, boas-vindas, seguranÃ§a, permissÃµes e configuraÃ§Ãµes â€” tudo nativo, sem bots.</p>
        </div>`;
    },
    'srv-logs'() {
      return `
        <h1 class="settings-h1">Registros (Auditoria)</h1>
        <p class="settings-sub">Painel completo de auditoria. Tudo em uma Ãºnica tela, rÃ¡pido e organizado â€” sem instalar bots.</p>
        <div class="audit-filters">
          <select class="setting-select" id="log-filter-type"><option value="all">Todos os eventos</option><option value="msg">Mensagens</option><option value="member">Membros</option><option value="role">Cargos</option><option value="channel">Canais</option><option value="mod">ModeraÃ§Ã£o</option><option value="server">Servidor</option></select>
          <select class="setting-select" id="log-filter-user"><option value="all">Todos os responsÃ¡veis</option><option>Luna</option><option>Rafa</option><option>TucanBot</option></select>
          <input class="setting-input" id="log-filter-text" placeholder="Filtrar por palavra..." style="min-width:200px;">
        </div>
        <div class="log-list" id="audit-log-list">${renderAuditLogsHTML('all','all','')}</div>`;
    },
    'srv-welcome'() {
      return `
        <h1 class="settings-h1">Boas-vindas e verificaÃ§Ã£o</h1>
        <p class="settings-sub">Configure entrada de membros, verificaÃ§Ã£o e proteÃ§Ã£o.</p>
        <div class="settings-section">
          <h3>Boas-vindas</h3>
          ${toggleRow('Mensagem de boas-vindas','Enviar mensagem automÃ¡tica quando alguÃ©m entrar.','_demo.welcome',true)}
          <div class="field" style="margin-top:12px;"><span>Mensagem</span><textarea class="setting-textarea" id="welcome-msg">Bem-vindo(a) ao ${esc(getServer().name)}, {usuario}! Leia as regras em #regras e divirta-se. ðŸ¦</textarea></div>
          <div class="setting-row"><div><div class="setting-label">Canal de boas-vindas</div><div class="setting-desc">Onde a mensagem serÃ¡ enviada.</div></div><div class="setting-control"><select class="setting-select"><option>#boas-vindas</option><option>#geral</option></select></div></div>
        </div>
        <div class="settings-section">
          <h3>VerificaÃ§Ã£o</h3>
          ${toggleRow('VerificaÃ§Ã£o por reaÃ§Ã£o','Membro precisa reagir para acessar o servidor.','_demo.verifyReaction',true)}
          ${toggleRow('CAPTCHA para novos membros','Protege contra contas maliciosas e raids.','_demo.captcha',true)}
          ${toggleRow('AprovaÃ§Ã£o manual','Moderadores aprovam novos membros.','_demo.manualApprove',false)}
          ${toggleRow('Perguntas de entrada','FaÃ§a perguntas antes de liberar acesso.','_demo.questions',false)}
        </div>`;
    },
    'srv-automations'() {
      return `
        <h1 class="settings-h1">AutomaÃ§Ãµes</h1>
        <p class="settings-sub">Construtor visual de automaÃ§Ãµes com gatilhos, condiÃ§Ãµes e aÃ§Ãµes.</p>
        <div class="settings-section">
          <h3>AutomaÃ§Ãµes ativas</h3>
          <div class="automation-list">
            ${autoCard('Boas-vindas completas','Quando alguÃ©m entrar â†’ atribuir cargo "Membro" â†’ enviar mensagem em #boas-vindas â†’ registrar no log.','Ativado')}
            ${autoCard('Anti-spam','Quando mensagem repetida 5x â†’ apagar mensagens â†’ silenciar 10 min â†’ avisar moderadores.','Ativado')}
            ${autoCard('NÃ­vel 10','Quando usuÃ¡rio atingir nÃ­vel 10 â†’ atribuir cargo "Veterano" â†’ enviar parabÃ©ns.','Ativado')}
          </div>
          <div style="margin-top:12px;"><button class="btn-primary" id="create-automation-btn">+ Criar automaÃ§Ã£o</button></div>
        </div>
        <div class="settings-section">
          <h3>Exemplo de gatilhos</h3>
          <div class="pill-row"><span class="pill">Membro entrou</span><span class="pill">Mensagem enviada</span><span class="pill">ReaÃ§Ã£o adicionada</span><span class="pill">NÃ­vel alcanÃ§ado</span><span class="pill">Palavra detectada</span><span class="pill">Ticket criado</span></div>
        </div>`;
    },
    'srv-community'() {
      return `
        <h1 class="settings-h1">Comunidade</h1>
        <p class="settings-sub">Tickets, sugestÃµes, eventos, nÃ­veis, fÃ³runs e enquetes â€” nativos.</p>
        <div class="aboard">
          <div class="aboard-stat"><div class="aboard-num">12</div><div class="aboard-label">Tickets abertos</div></div>
          <div class="aboard-stat"><div class="aboard-num">34</div><div class="aboard-label">SugestÃµes</div></div>
          <div class="aboard-stat"><div class="aboard-num">5</div><div class="aboard-label">Eventos</div></div>
          <div class="aboard-stat"><div class="aboard-num">NÃ­vel 8</div><div class="aboard-label">Seu nÃ­vel no servidor</div></div>
        </div>
        <div class="settings-section">
          <h3>Tickets</h3>
          <div class="ticket-list">
            ${ticketRow('#1042','Problema com cargo','Aberto','Rafa')}
            ${ticketRow('#1041','DÃºvida sobre evento','Em andamento','Luna')}
            ${ticketRow('#1040','DenÃºncia de spam','Resolvido','TucanBot')}
          </div>
          <div style="margin-top:12px;"><button class="btn-secondary" id="new-ticket-btn">+ Novo ticket</button></div>
        </div>
        <div class="settings-section">
          <h3>SugestÃµes</h3>
          <div class="ticket-list">
            ${ticketRow('Mais presets de gradiente','24 votos â€¢ Em anÃ¡lise','Em anÃ¡lise','Nico')}
            ${ticketRow('Modo AMOLED puro','18 votos â€¢ Planejado','Planejado','Bia')}
          </div>
        </div>
        <div class="settings-section">
          <h3>Eventos</h3>
          <div class="ticket-list">
            ${ticketRow('Noite de jogos','SÃ¡bado, 20:00 â€¢ Sala de voz','Agendado','Rafa')}
            ${ticketRow('Jam de mÃºsica','Domingo, 18:00 â€¢ Sala de mÃºsica','Agendado','Theo')}
          </div>
          <div style="margin-top:12px;"><button class="btn-secondary" id="new-event-btn">+ Criar evento</button></div>
        </div>
        <div class="settings-section">
          <h3>Sistema de nÃ­veis e XP</h3>
          <p class="setting-desc">ExperiÃªncia por atividade, nÃ­veis, recompensas, rankings e cargos automÃ¡ticos. Nativo, inspirado no MEE6/Loritta â€” sem bot.</p>
        </div>`;
    },
    whatsnew() {
      return `
        <h1 class="settings-h1">${esc(t('settings.whatsnew'))}</h1>
        <p class="settings-sub">O guia completo das novidades do TucanCord. Clique para ir atÃ© a funcionalidade.</p>
        <div class="novelties-grid" id="settings-novelties-grid"></div>`;
    },
    about() {
      return `
        <h1 class="settings-h1">Sobre o TucanCord</h1>
        <p class="settings-sub">A nova geraÃ§Ã£o dos aplicativos de comunicaÃ§Ã£o.</p>
        <div class="settings-section">
          <div style="display:flex;gap:16px;align-items:center;margin-bottom:16px;">
            <img src="tucancord.png" alt="TucanCord" style="width:72px;height:72px;border-radius:18px;">
            <div>
              <div style="font-size:24px;font-weight:900;color:#fff;">TucanCord</div>
              <div style="color:#b5bac1;">VersÃ£o 1.0.0 â€¢ Tudo grÃ¡tis, para todos</div>
            </div>
          </div>
          <p class="setting-desc" style="font-size:14px;line-height:1.7;">TucanCord reÃºne o melhor da comunicaÃ§Ã£o em comunidade: familiar como o Discord, mas com mais liberdade, mais personalizaÃ§Ã£o e recursos nativos que normalmente exigiriam bots ou assinaturas. Sem Nitro. Sem paywall. Sem limites artificiais.</p>
        </div>
        <div class="settings-section">
          <h3>PrincÃ­pios</h3>
          <ul class="check-list">
            <li>Todas as funcionalidades grÃ¡tis para todos.</li>
            <li>Sem Nitro, Premium, VIP ou assinatura.</li>
            <li>PersonalizaÃ§Ã£o total do app e do perfil.</li>
            <li>ModeraÃ§Ã£o, mÃºsica e automaÃ§Ãµes nativas.</li>
            <li>SeguranÃ§a, privacidade e controle do usuÃ¡rio.</li>
          </ul>
        </div>`;
    }
  };

  function togglePanel(title, sub, items, demoOnly=false) {
    return `
      <h1 class="settings-h1">${esc(title)}</h1>
      <p class="settings-sub">${esc(sub)}</p>
      <div class="settings-section">
        ${items.map(([label, desc, key]) => toggleRow(label, desc, key, demoOnly)).join('')}
      </div>`;
  }
  function toggleRow(label, desc, key, demoOnly=false) {
    const val = demoOnly ? true : getByPath(state, key);
    return `<div class="setting-row"><div><div class="setting-label">${esc(label)}</div><div class="setting-desc">${esc(desc)}</div></div><div class="setting-control"><button class="toggle ${val?'on':''}" ${demoOnly?'data-demo-toggle':'data-toggle="'+esc(key)+'"'}></button></div></div>`;
  }
  function soundRow(label, key, options) {
    return `<div class="setting-row"><div><div class="setting-label">${esc(label)}</div><div class="setting-desc">Escolha o som ou use um personalizado.</div></div><div class="setting-control"><select class="setting-select" data-sound-setting="${key}">${options.map(o=>`<option ${state.theme[key]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div></div>`;
  }
  function keybindRow(action, keys) {
    return `<div class="setting-row"><div class="setting-label">${esc(action)}</div><div class="setting-control"><span class="kbd">${esc(keys)}</span></div></div>`;
  }
  function autoCard(name, desc, status) {
    return `<div class="automation-card"><div class="automation-top"><div><div class="automation-name">${esc(name)}</div><div class="automation-desc">${esc(desc)}</div></div><span style="color:#57d68d;font-size:12px;font-weight:700;">${esc(status)}</span></div></div>`;
  }
  function ticketRow(name, desc, status, who) {
    return `<div class="ticket-row" style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;"><div><div class="automation-name">${esc(name)}</div><div class="automation-desc">${esc(desc)}</div></div><div style="text-align:right;"><div style="font-size:12px;color:#b5bac1;">${esc(status)}</div><div style="font-size:12px;color:#949ba4;margin-top:4px;">${esc(who)}</div></div></div>`;
  }
  function getByPath(obj, path) { return path.split('.').reduce((o,k)=> (o&&o[k]!==undefined)?o[k]:undefined, obj); }
  function setByPath(obj, path, val) { const parts=path.split('.'); let o=obj; for(let i=0;i<parts.length-1;i++){ o=o[parts[i]]; } o[parts[parts.length-1]]=val; }
  function maskEmail(email) { if(!email) return 'â€”'; const [a,b]=email.split('@'); if(!b) return email; return a.slice(0,2) + '***@' + b; }
  function renderFriendRecosHTML() {
    return `<div class="reco-list">${MEMBERS.filter(m=>!m.bot).slice(0,3).map(m=>`<div class="reco-item"><img src="${esc(m.avatar)}"><div style="min-width:0;"><span class="reco-name">${esc(m.name)}</span><span class="reco-sub">${esc(m.game||'')}</span></div><button class="btn-secondary" data-reco-add="${esc(m.id)}">+</button></div>`).join('')}</div>`;
  }


  // ==================== AUDIT LOGS ====================
  const AUDIT_LOGS = [
    { type:'member', icon:'âž•', text:'<strong>Luna</strong> entrou no servidor.', meta:'Hoje Ã s 09:12 â€¢ Membro', who:'Sistema' },
    { type:'msg', icon:'ðŸ—‘ï¸', text:'<strong>TucanBot</strong> apagou uma mensagem de <strong>SpamUser</strong> em #geral.', meta:'Hoje Ã s 09:30 â€¢ Mensagem â€¢ Automod', who:'TucanBot' },
    { type:'role', icon:'ðŸ·ï¸', text:'<strong>Rafa</strong> adicionou o cargo <strong>DJ</strong> a <strong>Theo</strong>.', meta:'Hoje Ã s 10:02 â€¢ Cargos', who:'Rafa' },
    { type:'channel', icon:'ðŸ“', text:'<strong>Luna</strong> criou o canal <strong>#mÃ­dia-e-clipes</strong>.', meta:'Hoje Ã s 10:15 â€¢ Canal', who:'Luna' },
    { type:'mod', icon:'âš ï¸', text:'<strong>Rafa</strong> aplicou advertÃªncia a <strong>Nico</strong>. Motivo: flood.', meta:'Hoje Ã s 10:40 â€¢ ModeraÃ§Ã£o', who:'Rafa' },
    { type:'server', icon:'âš™ï¸', text:'<strong>Luna</strong> alterou o banner do servidor.', meta:'Hoje Ã s 11:00 â€¢ Servidor', who:'Luna' },
    { type:'member', icon:'ðŸšª', text:'<strong>UsuÃ¡rioTeste</strong> saiu do servidor.', meta:'Ontem Ã s 22:10 â€¢ Membro', who:'Sistema' },
    { type:'mod', icon:'ðŸ”¨', text:'<strong>TucanBot</strong> baniu <strong>ContaMaliciosa</strong>. Motivo: raid.', meta:'Ontem Ã s 22:12 â€¢ ModeraÃ§Ã£o', who:'TucanBot' },
    { type:'msg', icon:'âœï¸', text:'<strong>Bia</strong> editou uma mensagem em #estudos-geral.', meta:'Ontem Ã s 18:03 â€¢ Mensagem', who:'Bia' },
    { type:'role', icon:'ðŸ”‘', text:'<strong>Luna</strong> atualizou permissÃµes do cargo <strong>Moderador</strong>.', meta:'Ontem Ã s 17:40 â€¢ Cargos', who:'Luna' }
  ];
  function renderAuditLogsHTML(type, who, text) {
    const items = AUDIT_LOGS.filter(l => (type==='all'||l.type===type) && (who==='all'||l.who===who) && (!text || l.text.toLowerCase().includes(text.toLowerCase()) || l.meta.toLowerCase().includes(text.toLowerCase())));
    if (!items.length) return '<div class="empty-state"><h3>Nenhum registro encontrado</h3><p>Ajuste os filtros.</p></div>';
    return items.map(l => `<div class="log-row"><div class="log-icon">${l.icon}</div><div style="min-width:0;"><div class="log-text">${l.text}</div><div class="log-meta">${esc(l.meta)}</div></div></div>`).join('');
  }

  // ==================== NAVIGATION ====================
  function showView(view) {
    state.activeView = view;
    $$('.view').forEach(v => v.classList.remove('active-view'));
    const map = { chat:'view-chat', explore:'view-explore', 'find-friends':'view-find-friends', notifications:'view-notifications', activities:'view-activities', 'nitro-free':'view-nitro-free', shop:'view-shop', 'home-dms':'view-chat' };
    const id = map[view] || 'view-chat';
    $('#' + id)?.classList.add('active-view');
    if (view !== 'chat') activeDM = null;
    // member list visibility
    const memberList = $('#member-list');
    memberList.style.display = (view === 'chat' && !activeDM) ? '' : 'none';
    // topbar controls
    const showChatControls = view === 'chat';
    $('#tb-voice').style.display = showChatControls ? '' : 'none';
    $('#tb-video').style.display = showChatControls ? '' : 'none';
    $('#tb-pin').style.display = showChatControls ? '' : 'none';
    $('#tb-members').style.display = showChatControls ? '' : 'none';
    // active nav states
    $$('.sidebar-nav-item').forEach(b => b.classList.toggle('active', b.dataset.nav === view || (view==='home-dms' && b.dataset.nav==='home')));
    renderServers();
    renderSidebar();
    renderTopbar();
    if (view === 'chat') renderMessages();
    if (view === 'explore') renderExplore();
    if (view === 'find-friends') renderFriendPosts();
    if (view === 'notifications') renderNotifications();
    if (view === 'activities') { renderActivityFeed(); }
    if (view === 'nitro-free') renderFreeGrid();
    if (view === 'shop') renderThemeGallery();
    saveState();
  }

  function openDM(dmId) {
    const dm = DM_THREADS.find(d => d.id === dmId);
    if (!dm) return;
    activeDM = dm;
    markDmRead(dmId, true);
    state.activeView = 'chat';
    showView('chat');
    renderServers();
  }

  function openChannel(channelId) {
    const ch = getChannels().find(c => c.id === channelId);
    if (!ch) return;
    activeDM = null;
    state.activeChannelId = channelId;
    markChannelRead(channelId, true);
    // if all channels in server read, mark server read
    const sid = state.activeServerId;
    const allRead = (CHANNELS[sid]||[]).filter(c=>!c.cat).every(c => !isChannelUnread(c.id));
    if (allRead) state.readState.servers[sid] = 'read';
    state.activeView = 'chat';
    showView('chat');
    renderServers();
  }

  function openServer(serverId) {
    state.activeServerId = serverId;
    activeDM = null;
    const channels = getChannels().filter(c=>c.id);
    const first = channels.find(c=>c.type==='text') || channels[0];
    state.activeChannelId = first ? first.id : 'geral';
    state.activeView = 'chat';
    showView('chat');
    renderMembers();
  }

  // ==================== MUSIC ====================
  let musicState = { playing: false, index: 0, queue: [
    { title:'lofi hip hop radio â€” beats to relax/study to', author:'Lofi Girl', dur:'LIVE', thumb:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=120&q=60&auto=format&fit=crop', url:'https://www.youtube.com/watch?v=jfKfPfyJRdk' },
    { title:'Synthwave Mix 2026', author:'Neon Drive', dur:'52:10', thumb:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&q=60&auto=format&fit=crop', url:'https://www.youtube.com/watch?v=4xDzrJKXOOY' },
    { title:'Chill Gaming Beats', author:'Tucan Beats', dur:'1:20:00', thumb:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=120&q=60&auto=format&fit=crop', url:'https://www.youtube.com/watch?v=MVPTGNGiI-4' }
  ], progress: 0, timer: null };

  function openMusicPanel() { $('#music-panel').classList.remove('hidden'); renderMusic(); }
  function closeMusicPanel() { $('#music-panel').classList.add('hidden'); }
  function renderMusic() {
    const q = $('#music-queue-list');
    const cur = musicState.queue[musicState.index];
    if (cur) {
      $('#music-now-title').textContent = cur.title;
      $('#music-now-sub').textContent = cur.author + ' â€¢ ' + cur.dur;
      $('#music-now-art').style.backgroundImage = `url('${cur.thumb}')`;
      $('#music-now-art').textContent = '';
    } else {
      $('#music-now-title').textContent = t('music.nothing');
      $('#music-now-sub').textContent = t('music.nothingSub');
      $('#music-now-art').style.backgroundImage = '';
      $('#music-now-art').textContent = 'â™ª';
    }
    $('#music-toggle').textContent = musicState.playing ? 'â¸' : 'â–¶';
    $('#music-progress-bar').style.width = musicState.progress + '%';
    q.innerHTML = musicState.queue.map((tr, i) => `
      <div class="queue-item ${i===musicState.index?'active':''}" data-queue-index="${i}">
        <img class="queue-art" src="${esc(tr.thumb)}" alt="">
        <div class="queue-meta"><div class="queue-title">${esc(tr.title)}</div><div class="queue-sub">${esc(tr.author)}</div></div>
        <span class="queue-dur">${esc(tr.dur)}</span>
      </div>`).join('') || '<div class="muted" style="padding:10px;">Fila vazia.</div>';

    const pl = $('#music-playlists');
    pl.innerHTML = state.playlists.map(p => `<div class="queue-item" data-play-playlist="${p.id}"><div class="queue-art" style="display:flex;align-items:center;justify-content:center;background:#333;">ðŸŽ¶</div><div class="queue-meta"><div class="queue-title">${esc(p.name)}</div><div class="queue-sub">${p.tracks.length} faixas</div></div></div>`).join('');
  }
  function playMusic(index) {
    if (index !== undefined) musicState.index = index;
    const cur = musicState.queue[musicState.index];
    if (!cur) return;
    musicState.playing = true;
    musicState.progress = 0;
    clearInterval(musicState.timer);
    musicState.timer = setInterval(() => {
      if (!musicState.playing) return;
      musicState.progress = Math.min(100, musicState.progress + 2);
      $('#music-progress-bar').style.width = musicState.progress + '%';
      if (musicState.progress >= 100) { nextTrack(); }
    }, 1000);
    renderMusic();
    toast(`Tocando: ${cur.title}`, 'success');
  }
  function toggleMusic() {
    if (!musicState.queue.length) return;
    musicState.playing = !musicState.playing;
    if (musicState.playing && !musicState.timer) playMusic(musicState.index);
    renderMusic();
  }
  function nextTrack() { if (!musicState.queue.length) return; musicState.index = (musicState.index + 1) % musicState.queue.length; musicState.progress = 0; renderMusic(); if (musicState.playing) playMusic(musicState.index); }
  function prevTrack() { if (!musicState.queue.length) return; musicState.index = (musicState.index - 1 + musicState.queue.length) % musicState.queue.length; musicState.progress = 0; renderMusic(); if (musicState.playing) playMusic(musicState.index); }

  function addTrackFromInput() {
    const val = $('#music-search-input').value.trim();
    if (!val) return;
    const isUrl = /^https?:\/\//i.test(val);
    const track = {
      title: isUrl ? `VÃ­deo do YouTube` : val,
      author: isUrl ? (new URL(val).hostname.replace('www.','')) : 'Busca no YouTube',
      dur: '4:00',
      thumb: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&q=60&auto=format&fit=crop',
      url: isUrl ? val : `https://www.youtube.com/results?search_query=${encodeURIComponent(val)}`
    };
    // if it's a youtube url, show a nicer title
    if (isUrl) {
      try {
        const u = new URL(val);
        const v = u.searchParams.get('v');
        if (v) track.title = `YouTube: ${v}`;
      } catch {}
    }
    musicState.queue.push(track);
    $('#music-search-input').value = '';
    playMusic(musicState.queue.length - 1);
  }

  // ==================== CALL ====================
  let callState = { open:false, kind:'voice', start:null, timer:null, cam:false, screen:false, muted:false };
  function openCall(kind='voice') {
    callState.open = true; callState.kind = kind; callState.start = Date.now(); callState.cam = (kind==='video'); callState.screen = false;
    $('#call-overlay').classList.remove('hidden');
    $('#call-badge').textContent = kind === 'video' ? 'CHAMADA DE VÃDEO' : (kind === 'music' ? 'SALA DE MÃšSICA' : 'CHAMADA DE VOZ');
    $('#call-channel-name').textContent = '# ' + getActiveChannelName().replace(/^#/,'');
    renderCallTiles();
    clearInterval(callState.timer);
    callState.timer = setInterval(updateCallTimer, 1000);
    updateCallTimer();
    if (kind === 'music') openMusicPanel();
    toast('Chamada iniciada. Roteamento global ativo.', 'success');
  }
  function closeCall() {
    callState.open = false;
    clearInterval(callState.timer);
    $('#call-overlay').classList.add('hidden');
    toast('Chamada encerrada.');
  }
  function updateCallTimer() {
    if (!callState.start) return;
    const s = Math.floor((Date.now()-callState.start)/1000);
    const mm = String(Math.floor(s/60)).padStart(2,'0');
    const ss = String(s%60).padStart(2,'0');
    $('#call-timer').textContent = `${mm}:${ss}`;
  }
  function renderCallTiles() {
    const participants = [
      { name: state.user.name, avatar: state.user.avatar, me:true, speaking: !callState.muted },
      ...MEMBERS.filter(m=>!m.bot && m.status!=='offline').slice(0,3).map(m => ({ name:m.name, avatar:m.avatar, me:false, speaking: m.id==='m1' }))
    ];
    $('#call-tiles').innerHTML = participants.map(p => `
      <div class="call-tile ${p.speaking?'speaking':''}">
        <img class="call-tile-avatar" src="${esc(p.avatar)}" alt="${esc(p.name)}">
        <div class="call-tile-name">${esc(p.name)}${p.me?' (vocÃª)':''}</div>
        <div class="call-tile-tag">${p.speaking ? 'ðŸŽ™ï¸ Falando' : (callState.muted && p.me ? 'ðŸ”‡ Mutado' : 'Conectado')}</div>
      </div>`).join('') + (callState.screen ? `<div class="call-tile" style="width:320px;background:#101217;"><div style="width:100%;aspect-ratio:16/9;background:linear-gradient(135deg,#2b2d31,#3a3d45);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#b5bac1;font-size:13px;">ðŸ–¥ï¸ Sua tela (demonstraÃ§Ã£o)</div><div class="call-tile-name" style="margin-top:10px;">Compartilhamento de tela</div></div>` : '');
  }


  // ==================== MODALS / ACTIONS ====================
  function openFriendPostModal() {
    openModal(t('find.create'), `
      <div class="form-grid">
        <label class="field"><span>Nome exibido</span><input class="setting-input" id="fp-name" value="${esc(state.user.name)}"></label>
        <label class="field"><span>DescriÃ§Ã£o</span><textarea class="setting-textarea" id="fp-bio" placeholder="Fale sobre vocÃª e o que procura...">${esc(state.myFriendPost?.bio || '')}</textarea></label>
        <div class="form-row">
          <label class="field"><span>Interesses (separados por vÃ­rgula)</span><input class="setting-input" id="fp-interests" value="${esc((state.myFriendPost?.interests||[]).join(', '))}" placeholder="MÃºsica, arte, RPG..."></label>
          <label class="field"><span>Jogos favoritos</span><input class="setting-input" id="fp-games" value="${esc((state.myFriendPost?.games||[]).join(', '))}" placeholder="Minecraft, Valorant..."></label>
        </div>
        <div class="form-row">
          <label class="field"><span>Idiomas</span><input class="setting-input" id="fp-langs" value="${esc((state.myFriendPost?.langs||['PortuguÃªs']).join(', '))}" placeholder="PortuguÃªs, English..."></label>
          <label class="field"><span>PreferÃªncia</span><input class="setting-input" id="fp-pref" value="${esc(state.myFriendPost?.pref||'Conversar e jogar')}" placeholder="Jogar em grupo, conversar..."></label>
        </div>
        <label class="field"><span>Idade (opcional, nÃ£o pÃºblica por padrÃ£o)</span><input class="setting-input" id="fp-age" value="${esc(state.myFriendPost?.age||'')}" placeholder="Opcional"></label>
        <p class="small-note">Sua publicaÃ§Ã£o serÃ¡ visÃ­vel no mural. VocÃª pode apagÃ¡-la e criar outra a qualquer momento. DenÃºncias e bloqueios estÃ£o disponÃ­veis.</p>
      </div>
    `, `<button class="btn-ghost" id="fp-cancel">${esc(t('common.cancel'))}</button><button class="btn-primary" id="fp-save">${esc(t('common.save'))}</button>`);
    $('#fp-cancel').onclick = closeModal;
    $('#fp-save').onclick = () => {
      const post = {
        id: 'mine',
        name: $('#fp-name').value.trim() || state.user.name,
        username: state.user.username + '#' + state.user.discriminator,
        avatar: state.user.avatar,
        bio: $('#fp-bio').value.trim() || 'OlÃ¡! Quero fazer novas amizades no TucanCord.',
        interests: $('#fp-interests').value.split(',').map(s=>s.trim()).filter(Boolean),
        games: $('#fp-games').value.split(',').map(s=>s.trim()).filter(Boolean),
        langs: $('#fp-langs').value.split(',').map(s=>s.trim()).filter(Boolean),
        pref: $('#fp-pref').value.trim() || 'Conversar',
        age: $('#fp-age').value.trim(),
        status: state.user.status
      };
      state.myFriendPost = post;
      // also add/update in public list
      const idx = state.friendPosts.findIndex(p=>p.id==='mine');
      if (idx>=0) state.friendPosts[idx]=post; else state.friendPosts.unshift(post);
      saveState();
      closeModal();
      renderFriendPosts();
      toast('PublicaÃ§Ã£o salva no mural!', 'success');
    };
  }

  function openProfileEditor() {
    openSettings('profile');
  }

  function renderProfilePreview() {
    const el = $('#profile-preview-card');
    if (!el) return;
    const tabs = (state.user.aboutTabs||[]).map(t=>`<span class="pp-tag">${esc(t)}</span>`).join('');
    el.innerHTML = `
      <div style="max-width:340px;background:#232428;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.06);box-shadow:var(--shadow);">
        <div style="height:80px;background:${esc(state.user.bannerType==='image'?`url('${esc(state.user.banner)}') center/cover`:state.user.banner)};"></div>
        <div style="padding:0 16px 16px;position:relative;">
          <img src="${esc(state.user.avatar)}" style="width:84px;height:84px;border-radius:24px;border:6px solid #232428;object-fit:cover;margin-top:-40px;background:#444;display:block;">
          <div style="margin-top:10px;font-size:20px;font-weight:800;color:${esc(state.user.nameColor||'#fff')};">${esc(state.user.name)}</div>
          <div style="font-size:13px;color:#b5bac1;">@${esc(state.user.username)} â€¢ ${esc(state.user.pronouns||'')}</div>
          <div style="height:1px;background:rgba(255,255,255,.08);margin:14px 0;"></div>
          <div style="font-size:11px;font-weight:700;color:#b5bac1;margin-bottom:6px;text-transform:uppercase;">Sobre mim</div>
          <div style="font-size:13px;color:#dbdee1;line-height:1.6;">${esc(state.user.bio||'')}</div>
          <div style="margin-top:12px;"><div style="font-size:11px;font-weight:700;color:#b5bac1;margin-bottom:6px;text-transform:uppercase;">Abas do perfil</div><div class="pp-tags">${tabs}</div></div>
        </div>
      </div>`;
  }

  function openProfilePopover(member) {
    const pop = $('#profile-popover');
    const isMe = member.id === 'me';
    const m = isMe ? { name: state.user.name, username: state.user.username, avatar: state.user.avatar, color: state.user.nameColor || state.theme.accent2, bio: state.user.bio, status: state.user.status, role: 'VocÃª', game: state.user.customStatus } : member;
    const tabs = (state.user.aboutTabs||['Sobre mim']).slice(0,4).map(t=>`<span class="pp-tag">${esc(t)}</span>`).join('');
    pop.innerHTML = `
      <div class="pp-banner" style="background:${esc(isMe ? (state.user.bannerType==='image'?`url('${esc(state.user.banner)}') center/cover`:state.user.banner) : 'linear-gradient(120deg,#333,#555)')};"></div>
      <div class="pp-body">
        <img class="pp-avatar" src="${esc(m.avatar)}" alt="${esc(m.name)}">
        <div class="pp-name" style="color:${esc(m.color||'#fff')}">${esc(m.name)}</div>
        <div class="pp-user">@${esc(m.username||m.name.toLowerCase())} â€¢ ${esc(t('status.'+(m.status||'online)')))}</div>
        <div class="pp-divider"></div>
        <div class="pp-section-title">Sobre mim</div>
        <div class="pp-bio">${esc(m.bio || 'Sem biografia por enquanto.')}</div>
        ${isMe ? `<div style="margin-top:10px;"><div class="pp-section-title">Abas</div><div class="pp-tags">${tabs}</div></div>` : `<div style="margin-top:10px;"><div class="pp-section-title">Atividade</div><div class="pp-bio">${esc(m.activity||m.game||'â€”')}</div></div>`}
        <div class="pp-actions">
          ${isMe ? `<button class="btn-secondary" id="pp-edit-profile">Editar perfil</button>` : `<button class="btn-primary" id="pp-add-friend">Adicionar</button><button class="btn-secondary" id="pp-msg">Mensagem</button>`}
        </div>
      </div>`;
    pop.style.top = '80px';
    pop.style.right = '260px';
    pop.classList.remove('hidden');
    $('#pp-edit-profile')?.addEventListener('click', () => { pop.classList.add('hidden'); openSettings('profile'); });
    $('#pp-add-friend')?.addEventListener('click', () => { toast('Pedido de amizade enviado!', 'success'); pop.classList.add('hidden'); });
    $('#pp-msg')?.addEventListener('click', () => { const dm = DM_THREADS.find(d=>d.name===m.name); if(dm) openDM(dm.id); pop.classList.add('hidden'); });
  }

  // ==================== SETTINGS RENDER/BIND ====================
  let currentSettingsPanel = 'account';
  function openSettings(panel='account') {
    currentSettingsPanel = panel;
    $('#settings-overlay').classList.remove('hidden');
    $('#settings-overlay').setAttribute('aria-hidden','false');
    renderSettingsPanel(panel);
    $$('.settings-item[data-settings]').forEach(b => b.classList.toggle('active', b.dataset.settings === panel));
  }
  function closeSettings() {
    $('#settings-overlay').classList.add('hidden');
    $('#settings-overlay').setAttribute('aria-hidden','true');
  }
  function renderSettingsPanel(panel) {
    currentSettingsPanel = panel;
    const fn = SETTINGS_PANELS[panel] || SETTINGS_PANELS.account;
    $('#settings-content-inner').innerHTML = fn();
    bindSettingsPanel(panel);
    if (panel === 'whatsnew') renderGuide($('#settings-novelties-grid'), true);
    if (panel === 'profile') renderProfilePreview();
  }
  function bindSettingsPanel(panel) {
    // toggles
    $$('#settings-content-inner [data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggle;
        const cur = getByPath(state, key);
        setByPath(state, key, !cur);
        btn.classList.toggle('on', !cur);
        saveState();
        if (key.startsWith('privacy.') || key.startsWith('notifications.')) toast('PreferÃªncia salva.', 'success');
        if (key === 'security.twoFactor') toast(state.security.twoFactor ? '2FA ativado (demo).' : '2FA desativado.', 'success');
      });
    });
    $$('#settings-content-inner [data-demo-toggle]').forEach(btn => btn.addEventListener('click', () => btn.classList.toggle('on')));

    // nav links inside settings
    $$('#settings-content-inner [data-goto-settings]').forEach(btn => btn.addEventListener('click', () => openSettings(btn.dataset.gotoSettings)));

    // account/profile
    $('#open-profile-editor')?.addEventListener('click', () => openSettings('profile'));
    $('#save-status-btn')?.addEventListener('click', () => {
      state.user.customStatus = $('#custom-status-input').value.trim();
      state.user.status = $('#presence-select').value;
      $('#me-status-text').textContent = t('status.'+state.user.status);
      $('#me-status-dot').className = 'status-dot ' + state.user.status;
      saveState(); toast('Status atualizado.', 'success'); renderMembers();
    });
    $$('#settings-content-inner [data-edit-field]').forEach(btn => btn.addEventListener('click', () => {
      const field = btn.dataset.editField;
      const map = {name:'Nome de exibiÃ§Ã£o', username:'Nome de usuÃ¡rio', email:'E-mail', phone:'Telefone'};
      const key = field === 'name' ? 'name' : field === 'username' ? 'username' : field === 'email' ? 'email' : 'phone';
      openModal('Editar ' + (map[field]||field), `<label class="field"><span>${esc(map[field]||field)}</span><input class="setting-input" id="edit-field-input" value="${esc(state.user[key]||'')}"></label>`, `<button class="btn-ghost" id="ef-cancel">Cancelar</button><button class="btn-primary" id="ef-save">Salvar</button>`);
      $('#ef-cancel').onclick = closeModal;
      $('#ef-save').onclick = () => { state.user[key] = $('#edit-field-input').value.trim(); if(key==='name') $('#me-name').textContent = state.user.name; saveState(); closeModal(); renderSettingsPanel('account'); toast('Salvo!', 'success'); };
    }));

    // profile
    $('#save-profile-btn')?.addEventListener('click', () => {
      state.user.name = $('#prof-name').value.trim() || state.user.name;
      state.user.pronouns = $('#prof-pronouns').value.trim();
      state.user.bio = $('#prof-bio').value.trim();
      state.user.avatar = $('#prof-avatar').value.trim() || state.user.avatar;
      state.user.nameColor = $('#prof-name-color').value;
      const bannerUrl = $('#prof-banner').value.trim();
      if (bannerUrl) { state.user.banner = bannerUrl; state.user.bannerType='image'; }
      else { state.user.bannerType='gradient'; state.user.banner = `linear-gradient(120deg,#8f0f1d,${state.theme.accent},${state.theme.accent2})`; }
      $('#me-name').textContent = state.user.name;
      $('#me-avatar').src = state.user.avatar;
      saveState(); renderProfilePreview(); renderMembers(); toast('Perfil salvo!', 'success');
    });
    $('#preview-profile-btn')?.addEventListener('click', () => { renderProfilePreview(); toast('PrÃ©via atualizada.'); });
    $('#add-profile-tab')?.addEventListener('click', () => {
      const v = $('#new-profile-tab').value.trim();
      if (!v) return;
      state.user.aboutTabs = state.user.aboutTabs || [];
      if (!state.user.aboutTabs.includes(v)) state.user.aboutTabs.push(v);
      $('#new-profile-tab').value=''; saveState(); renderSettingsPanel('profile');
    });
    // render tabs editor
    const tabsEd = $('#profile-tabs-editor');
    if (tabsEd) {
      tabsEd.innerHTML = (state.user.aboutTabs||[]).map((tab,i)=>`<span class="pill active" style="display:inline-flex;gap:8px;align-items:center;">${esc(tab)} <button data-remove-tab="${i}" style="color:#ffb3b8;font-weight:700;">Ã—</button></span>`).join('');
      tabsEd.querySelectorAll('[data-remove-tab]').forEach(b=>b.addEventListener('click',()=>{ state.user.aboutTabs.splice(Number(b.dataset.removeTab),1); saveState(); renderSettingsPanel('profile'); }));
    }

    // personalization
    $('#save-theme-colors')?.addEventListener('click', () => {
      state.theme.accent = $('#th-accent').value;
      state.theme.accent2 = $('#th-accent2').value;
      state.theme.msgColor = $('#th-msg').value;
      state.theme.nameColor = $('#th-name').value;
      state.theme.channelColor = $('#th-channel').value;
      state.theme.bgPrimary = $('#th-bg').value;
      applyTheme(); saveState(); toast('Cores aplicadas!', 'success');
    });
    $('#reset-theme-colors')?.addEventListener('click', () => {
      const d = structuredClone(DEFAULT_STATE.theme);
      state.theme = { ...state.theme, ...d, customCSS: state.theme.customCSS, wallpaper: state.theme.wallpaper, wallpaperOpacity: state.theme.wallpaperOpacity };
      applyTheme(); saveState(); renderSettingsPanel('personalization'); toast('Tema padrÃ£o restaurado.', 'success');
    });
    $('#th-font')?.addEventListener('change', (e)=>{ state.theme.font = e.target.value; applyTheme(); saveState(); });
    $('#th-fontsize')?.addEventListener('input', (e)=>{ state.theme.fontSize = Number(e.target.value); applyTheme(); saveState(); });
    $('#th-radius')?.addEventListener('input', (e)=>{ state.theme.radius = Number(e.target.value); applyTheme(); saveState(); });
    $('#toggle-gradient-ui')?.addEventListener('click', (e)=>{ state.theme.gradientUI = !state.theme.gradientUI; e.currentTarget.classList.toggle('on', state.theme.gradientUI); saveState(); toast('PreferÃªncia salva.'); });

    // appearance
    $$('#settings-content-inner [data-apply-theme]').forEach(btn => btn.addEventListener('click', () => { installTheme(btn.dataset.applyTheme); renderSettingsPanel('appearance'); }));
    $$('#settings-content-inner [data-wallpaper]').forEach(btn => btn.addEventListener('click', () => {
      state.theme.wallpaper = btn.dataset.wallpaper;
      applyTheme(); saveState(); renderSettingsPanel('appearance');
    }));
    $('#apply-custom-wallpaper')?.addEventListener('click', () => {
      const url = $('#custom-wallpaper-url').value.trim();
      const op = Number($('#wallpaper-opacity').value) / 100;
      state.theme.wallpaperOpacity = op;
      if (url) state.theme.wallpaper = url;
      applyTheme(); saveState(); renderSettingsPanel('appearance'); toast('Wallpaper aplicado!', 'success');
    });
    $('#wallpaper-opacity')?.addEventListener('input', (e)=>{ state.theme.wallpaperOpacity = Number(e.target.value)/100; applyTheme(); saveState(); });
    $('#save-custom-css')?.addEventListener('click', () => { state.theme.customCSS = $('#custom-css-input').value; applyTheme(); saveState(); toast('CSS salvo (sanitizado).', 'success'); });
    $('#clear-custom-css')?.addEventListener('click', () => { state.theme.customCSS=''; applyTheme(); saveState(); renderSettingsPanel('appearance'); toast('CSS removido.'); });
    $('#export-theme-btn')?.addEventListener('click', () => {
      const data = JSON.stringify({ theme: state.theme, name: 'Meu Tema TucanCord' }, null, 2);
      navigator.clipboard?.writeText(data).catch(()=>{});
      openModal('Exportar tema', `<p class="setting-desc" style="margin-bottom:10px;">Copie o JSON abaixo para compartilhar seu tema.</p><textarea class="setting-textarea" style="min-height:220px;font-family:monospace;font-size:12px;">${esc(data)}</textarea>`, `<button class="btn-primary" id="exp-close">Fechar</button>`);
      $('#exp-close').onclick = closeModal;
    });
    $('#import-theme-btn')?.addEventListener('click', () => {
      openModal('Importar tema', `<p class="setting-desc" style="margin-bottom:10px;">Cole o JSON de um tema TucanCord.</p><textarea class="setting-textarea" id="import-theme-json" style="min-height:180px;font-family:monospace;font-size:12px;" placeholder='{"theme":{...}}'></textarea>`, `<button class="btn-ghost" id="imp-cancel">Cancelar</button><button class="btn-primary" id="imp-apply">Importar</button>`);
      $('#imp-cancel').onclick = closeModal;
      $('#imp-apply').onclick = () => {
        try { const obj = JSON.parse($('#import-theme-json').value); if (obj.theme) { state.theme = { ...state.theme, ...obj.theme }; applyTheme(); saveState(); closeModal(); renderSettingsPanel('appearance'); toast('Tema importado!', 'success'); } else { toast('JSON invÃ¡lido.', 'warn'); } }
        catch { toast('JSON invÃ¡lido.', 'warn'); }
      };
    });

    // language
    $('#settings-language-select')?.addEventListener('change', (e) => { state.lang = e.target.value; saveState(); applyI18n(); renderSettingsPanel('language'); renderSidebar(); renderTopbar(); });

    // connections
    $$('#settings-content-inner [data-connect]').forEach(btn => btn.addEventListener('click', () => {
      const k = btn.dataset.connect;
      state.user.connections[k] = !state.user.connections[k];
      saveState(); renderSettingsPanel('connections');
      toast(state.user.connections[k] ? `${k} conectado!` : `${k} desconectado.`);
    }));

    // sounds
    $$('#settings-content-inner [data-sound-setting]').forEach(sel => sel.addEventListener('change', (e) => { state.theme[e.target.dataset.soundSetting] = e.target.value; saveState(); toast('Som atualizado.'); }));
    $('#upload-sound-btn')?.addEventListener('click', () => toast('Upload de som personalizado (atÃ© 5s) disponÃ­vel na versÃ£o completa. Demo: seleÃ§Ã£o salva.', 'success'));

    // voice
    $('#voice-input')?.addEventListener('input', e=>{ state.voice.inputGain=Number(e.target.value); saveState(); });
    $('#voice-output')?.addEventListener('input', e=>{ state.voice.outputVol=Number(e.target.value); saveState(); });
    $('#voice-quality')?.addEventListener('change', e=>{ state.voice.quality=e.target.value; saveState(); toast('Qualidade atualizada.'); });

    // chat
    $('#open-media-gallery')?.addEventListener('click', () => {
      openModal('Galeria de mÃ­dias', `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">${[1,2,3,4,5,6].map(i=>`<div style="aspect-ratio:1;border-radius:10px;background:linear-gradient(135deg,hsl(${i*40} 50% 35%),hsl(${i*40+30} 60% 55%));display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;">${['ðŸ–¼ï¸','ðŸŽ¬','ðŸŽžï¸','ðŸ“„','ðŸŽµ','ðŸ–¼ï¸'][i-1]}</div>`).join('')}</div><p class="small-note" style="margin-top:12px;">Galeria unificada de imagens, vÃ­deos, GIFs e arquivos da conversa/servidor.</p>`, `<button class="btn-primary" id="gal-close">Fechar</button>`);
      $('#gal-close').onclick = closeModal;
    });

    // advanced
    $('#open-sticker-creator')?.addEventListener('click', openStickerCreator);
    $('#open-gif-editor')?.addEventListener('click', () => toast('Editor de GIFs/imagens: recorte, texto, stickers e filtros (demo).', 'success'));
    $('#open-loritta-tools')?.addEventListener('click', openLorittaTools);

    // server
    $('#add-role-btn')?.addEventListener('click', () => toast('CriaÃ§Ã£o de cargo (demo): nome, cor, permissÃµes e Ã­cone.', 'success'));
    $('#add-auto-role')?.addEventListener('click', () => toast('Regra automÃ¡tica criada (demo).', 'success'));
    $('#add-punishment-rule')?.addEventListener('click', () => toast('Regra de puniÃ§Ã£o adicionada (demo).', 'success'));
    $('#open-warns')?.addEventListener('click', () => openModal('AdvertÃªncias', '<div class="log-list"><div class="log-row"><div class="log-icon">âš ï¸</div><div><div class="log-text"><strong>Nico</strong> â€” 1 advertÃªncia (flood)</div><div class="log-meta">Hoje Ã s 10:40 â€¢ por Rafa</div></div></div></div>', '<button class="btn-primary" id="w-close">Fechar</button>') || ($('#w-close').onclick=closeModal));
    $('#new-ticket-btn')?.addEventListener('click', () => toast('Ticket criado (demo).', 'success'));
    $('#new-event-btn')?.addEventListener('click', () => {
      openModal('Criar evento', `<div class="form-grid"><label class="field"><span>Nome do evento</span><input class="setting-input" id="ev-name" placeholder="Noite de jogos"></label><div class="form-row"><label class="field"><span>Data</span><input class="setting-input" id="ev-date" type="date"></label><label class="field"><span>Hora</span><input class="setting-input" id="ev-time" type="time"></label></div><label class="field"><span>Local/canal</span><input class="setting-input" id="ev-place" placeholder="#Sala de voz"></label></div>`, `<button class="btn-ghost" id="ev-c">Cancelar</button><button class="btn-primary" id="ev-s">Criar</button>`);
      $('#ev-c').onclick = closeModal;
      $('#ev-s').onclick = () => { closeModal(); toast('Evento criado!', 'success'); };
    });
    $('#create-automation-btn')?.addEventListener('click', openAutomationBuilder);
    $('#srv-banner-btn')?.addEventListener('click', ()=>toast('Banner do servidor configurado (demo). Gratuito, inclusive GIF.', 'success'));
    $('#srv-icon-btn')?.addEventListener('click', ()=>toast('Ãcone animado configurado (demo). Gratuito.', 'success'));
    $('#srv-channels-btn')?.addEventListener('click', ()=>toast('Gerenciamento de canais: texto, voz, vÃ­deo, fÃ³rum, anÃºncios, eventos e mais.', 'success'));
    $('#edit-server-banner')?.addEventListener('click', ()=>$('#srv-banner-btn')?.click());

    // logs filters
    const bindLogs = () => {
      const type = $('#log-filter-type')?.value || 'all';
      const who = $('#log-filter-user')?.value || 'all';
      const text = $('#log-filter-text')?.value || '';
      const el = $('#audit-log-list');
      if (el) el.innerHTML = renderAuditLogsHTML(type, who, text);
    };
    $('#log-filter-type')?.addEventListener('change', bindLogs);
    $('#log-filter-user')?.addEventListener('change', bindLogs);
    $('#log-filter-text')?.addEventListener('input', bindLogs);

    // security sessions
    $$('#settings-content-inner [data-end-session]').forEach(btn => btn.addEventListener('click', () => {
      state.security.sessions = state.security.sessions.filter(s => s.id !== btn.dataset.endSession);
      saveState(); renderSettingsPanel('security'); toast('SessÃ£o encerrada.');
    }));
  }


  function openStickerCreator() {
    openModal('Criador de figurinhas', `
      <div class="form-grid">
        <p class="setting-desc">Crie figurinhas estÃ¡ticas ou animadas. Recorte automÃ¡tico, remoÃ§Ã£o de fundo e exportaÃ§Ã£o em pacote.</p>
        <label class="field"><span>Nome da figurinha</span><input class="setting-input" id="sticker-name" placeholder="minha_figurinha"></label>
        <label class="field"><span>Imagem/GIF (URL ou upload demo)</span><input class="setting-input" id="sticker-url" placeholder="https://..."></label>
        <div class="form-row">
          <label class="field"><span>Recorte</span><select class="setting-select" style="width:100%;"><option>AutomÃ¡tico (remover fundo)</option><option>Quadrado</option><option>CÃ­rculo</option><option>Livre</option></select></label>
          <label class="field"><span>Tipo</span><select class="setting-select" style="width:100%;"><option>EstÃ¡tica</option><option>Animada</option></select></label>
        </div>
        <div style="background:#1a1b1f;border:1px dashed rgba(255,255,255,.15);border-radius:12px;padding:24px;text-align:center;color:#b5bac1;">
          <div style="font-size:36px;margin-bottom:8px;">ðŸ–¼ï¸</div>
          <div>PrÃ©via da figurinha</div>
          <div class="small-note">Demo local: o criador suporta recorte automÃ¡tico, remoÃ§Ã£o de fundo e pacotes personalizados.</div>
        </div>
      </div>
    `, `<button class="btn-ghost" id="st-c">Cancelar</button><button class="btn-primary" id="st-s">Criar figurinha</button>`);
    $('#st-c').onclick = closeModal;
    $('#st-s').onclick = () => { closeModal(); toast('Figurinha criada e adicionada ao seu pacote! (demo)', 'success'); };
  }

  function openLorittaTools() {
    openModal('Ferramentas da Loritta (nativas)', `
      <p class="setting-desc" style="margin-bottom:14px;">Funcionalidades inspiradas na Loritta, integradas nativamente â€” sem adicionar bot. DiversÃ£o, economia virtual, imagens, perfis, rankings e utilidades.</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
        ${[['ðŸ˜‚','DiversÃ£o','Comandos de interaÃ§Ã£o, piadas e brincadeiras.'],['ðŸ’°','Economia virtual','Moedas, diÃ¡rio, recompensas e loja.'],['ðŸ–¼ï¸','Imagens','Geradores de memes e imagens divertidas.'],['ðŸ†','Rankings','NÃ­veis, XP e leaderboards do servidor.'],['ðŸ› ï¸','Utilidades','Lembretes, enquetes, calculadora e mais.'],['ðŸ›¡ï¸','ModeraÃ§Ã£o','Avisos, mute, ban e logs integrados.']].map(([ic,tt,dd])=>`<div style="background:#232428;border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:14px;"><div style="font-size:22px;margin-bottom:8px;">${ic}</div><div style="font-weight:700;color:#f2f3f5;margin-bottom:4px;">${tt}</div><div style="font-size:12px;color:#b5bac1;line-height:1.5;">${dd}</div></div>`).join('')}
      </div>
    `, `<button class="btn-primary" id="lor-close">Fechar</button>`);
    $('#lor-close').onclick = closeModal;
  }

  function openAutomationBuilder() {
    openModal('Criar automaÃ§Ã£o', `
      <div class="form-grid">
        <label class="field"><span>Nome</span><input class="setting-input" id="au-name" placeholder="Boas-vindas completas"></label>
        <label class="field"><span>Gatilho</span><select class="setting-select" style="width:100%;"><option>Membro entrou no servidor</option><option>Mensagem enviada</option><option>ReaÃ§Ã£o adicionada</option><option>NÃ­vel alcanÃ§ado</option><option>Palavra detectada</option></select></label>
        <label class="field"><span>CondiÃ§Ã£o (opcional)</span><input class="setting-input" placeholder="Ex: canal = #boas-vindas"></label>
        <label class="field"><span>AÃ§Ãµes</span><textarea class="setting-textarea" placeholder="1. Atribuir cargo Membro&#10;2. Enviar mensagem em #boas-vindas&#10;3. Registrar no log"></textarea></label>
      </div>
      <p class="small-note">Construtor visual com gatilhos, condiÃ§Ãµes e aÃ§Ãµes. Nativo, sem bots.</p>
    `, `<button class="btn-ghost" id="au-c">Cancelar</button><button class="btn-primary" id="au-s">Salvar automaÃ§Ã£o</button>`);
    $('#au-c').onclick = closeModal;
    $('#au-s').onclick = () => { closeModal(); toast('AutomaÃ§Ã£o salva!', 'success'); };
  }

  function openEmojiPicker() { togglePicker('emoji'); }
  function openStickerPicker() { togglePicker('sticker'); }
  function openGifPicker() { togglePicker('gif'); }

  let activePicker = null;
  function togglePicker(kind) {
    closePicker();
    if (activePicker === kind) { activePicker = null; return; }
    activePicker = kind;
    const pop = document.createElement('div');
    pop.className = 'picker-pop';
    pop.id = 'picker-pop';
    if (kind === 'emoji') {
      const emojis = ['ðŸ˜€','ðŸ˜','ðŸ˜‚','ðŸ¤£','ðŸ˜Š','ðŸ˜','ðŸ¥°','ðŸ˜Ž','ðŸ¤”','ðŸ˜®','ðŸ˜¢','ðŸ˜¡','ðŸ‘','ðŸ‘Ž','ðŸ‘','ðŸ”¥','ðŸŽ‰','ðŸ’¯','ðŸ¦','ðŸŽµ','ðŸŽ®','ðŸ’œ','â¤ï¸','âœ¨','ðŸš€','ðŸ›¡ï¸','ðŸ“Œ','âœ…','â­','ðŸŒˆ'];
      pop.innerHTML = `<div class="picker-title">Emojis</div><div class="picker-grid">${emojis.map(e=>`<button class="picker-item" data-emoji-pick="${e}">${e}</button>`).join('')}</div>`;
    } else if (kind === 'sticker') {
      const stickers = [{n:'Tucan Feliz',a:'ðŸ¦'},{n:'GG',a:'ðŸŽ®'},{n:'Vibe',a:'ðŸŽµ'},{n:'Fogo',a:'ðŸ”¥'},{n:'Love',a:'ðŸ’–'},{n:'OK',a:'âœ…'}];
      pop.innerHTML = `<div class="picker-title">Figurinhas</div><div class="picker-sticker-grid">${stickers.map(s=>`<button class="picker-sticker" data-sticker-pick="${esc(s.n)}"><div class="picker-sticker-art">${s.a}</div><div class="picker-sticker-name">${esc(s.n)}</div></button>`).join('')}</div><div style="margin-top:10px;"><button class="btn-secondary" id="open-sticker-creator-from-picker" style="width:100%;">Criar figurinha</button></div>`;
    } else {
      const gifs = ['Festa','LOL','GG','Aprovado','Uau','DanÃ§a'];
      pop.innerHTML = `<div class="picker-title">GIFs</div><div class="picker-sticker-grid">${gifs.map((g,i)=>`<button class="picker-sticker" data-gif-pick="${esc(g)}"><div class="picker-sticker-art" style="font-size:18px;background:linear-gradient(135deg,hsl(${i*50} 70% 40%),hsl(${i*50+40} 70% 55%));border-radius:8px;height:70px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;">GIF</div><div class="picker-sticker-name">${esc(g)}</div></button>`).join('')}</div>`;
    }
    $('.center-col').appendChild(pop);
    pop.querySelectorAll('[data-emoji-pick]').forEach(b=>b.addEventListener('click', ()=>{ insertAtCursor($('#message-input'), b.dataset.emojiPick); closePicker(); $('#message-input').focus(); }));
    pop.querySelectorAll('[data-sticker-pick]').forEach(b=>b.addEventListener('click', ()=>{ sendMessage(`[Figurinha: ${b.dataset.stickerPick}]`); closePicker(); }));
    pop.querySelectorAll('[data-gif-pick]').forEach(b=>b.addEventListener('click', ()=>{ sendMessage(`[GIF: ${b.dataset.gifPick}]`); closePicker(); }));
    pop.querySelector('#open-sticker-creator-from-picker')?.addEventListener('click', ()=>{ closePicker(); openStickerCreator(); });
  }
  function closePicker() { $('#picker-pop')?.remove(); activePicker = null; }
  function insertAtCursor(input, text) { const start=input.selectionStart||0; const end=input.selectionEnd||0; input.value = input.value.slice(0,start)+text+input.value.slice(end); input.focus(); input.selectionStart=input.selectionEnd=start+text.length; }

  // ==================== GUIDE ====================
  const GUIDE_ITEMS = [
    { icon:'ðŸ‘¤', key:'profile', action: () => openSettings('profile') },
    { icon:'ðŸ–¼ï¸', key:'wallpapers', action: () => openSettings('appearance') },
    { icon:'ðŸŽ¨', key:'colors', action: () => openSettings('personalization') },
    { icon:'ðŸ§©', key:'stickers', action: () => { ensureApp(); openStickerPicker(); } },
    { icon:'âœ‚ï¸', key:'stickerMaker', action: () => { ensureApp(); openSettings('advanced'); setTimeout(openStickerCreator, 150); } },
    { icon:'ðŸ³ï¸', key:'serverBanner', action: () => openSettings('srv-overview') },
    { icon:'ðŸ“‹', key:'logs', action: () => openSettings('srv-logs') },
    { icon:'ðŸ¤–', key:'autoroles', action: () => openSettings('srv-roles') },
    { icon:'ðŸŽ­', key:'loritta', action: () => { ensureApp(); openSettings('advanced'); setTimeout(openLorittaTools, 150); } },
    { icon:'ðŸŽµ', key:'music', action: () => { ensureApp(); openServer('tucancord'); openChannel('sala-musica'); setTimeout(openMusicPanel, 200); } },
    { icon:'ðŸŸ¢', key:'spotify', action: () => openSettings('connections') },
    { icon:'ðŸ¤', key:'findFriends', action: () => { ensureApp(); showView('find-friends'); } },
    { icon:'ðŸŽ', key:'themes', action: () => openSettings('appearance') },
    { icon:'ðŸŒ', key:'translate', action: () => { ensureApp(); showView('chat'); openChannel('geral'); toast(t('guide.translateTip')); } }
  ];

  const GUIDE_TEXT = {
    'pt-BR': {
      profile:['PersonalizaÃ§Ã£o de perfil','Clique no seu avatar > Editar perfil'], wallpapers:['Wallpapers','ConfiguraÃ§Ãµes > AparÃªncia > Papel de parede'], colors:['Cores das mensagens','ConfiguraÃ§Ãµes > PersonalizaÃ§Ã£o'], stickers:['Figurinhas','Abra o seletor de emojis e escolha Figurinhas'], stickerMaker:['Criador de figurinhas','Ferramentas > Criador de figurinhas'], serverBanner:['Banner de servidor','ConfiguraÃ§Ãµes do servidor > VisÃ£o geral'], logs:['Logs','ConfiguraÃ§Ãµes do servidor > Registros'], autoroles:['Cargos automÃ¡ticos','ConfiguraÃ§Ãµes do servidor > Cargos e automaÃ§Ã£o'], loritta:['Ferramentas da Loritta','Ferramentas > DiversÃ£o (nativo)'], music:['MÃºsica','Canal de voz > abrir painel MÃºsica'], spotify:['Spotify','Perfil > ConexÃµes'], findFriends:['Procurar amigos','Clique em Procurar amigos, ao lado de Explorar servidores'], themes:['Temas','ConfiguraÃ§Ãµes > AparÃªncia > Temas'], translate:['TraduÃ§Ã£o','Clique no Ã­cone de traduÃ§Ã£o no chat']
    },
    'en-US': {
      profile:['Profile customization','Click your avatar > Edit profile'], wallpapers:['Wallpapers','Settings > Appearance > Wallpaper'], colors:['Message colors','Settings > Personalization'], stickers:['Stickers','Open the emoji picker and choose Stickers'], stickerMaker:['Sticker creator','Tools > Sticker creator'], serverBanner:['Server banner','Server settings > Overview'], logs:['Audit logs','Server settings > Audit log'], autoroles:['Auto-roles','Server settings > Roles & automation'], loritta:['Loritta tools','Tools > Fun (native)'], music:['Music','Voice channel > open Music panel'], spotify:['Spotify','Profile > Connections'], findFriends:['Find friends','Click Find friends, next to Explore servers'], themes:['Themes','Settings > Appearance > Themes'], translate:['Translation','Click the translate icon in chat']
    }
  };
  // fallback: use en-US for other langs (titles remain understandable) but we also map pt-PT->pt-BR
  GUIDE_TEXT['pt-PT'] = GUIDE_TEXT['pt-BR'];
  GUIDE_TEXT['en-GB'] = GUIDE_TEXT['en-US'];
  Object.assign(GUIDE_TEXT, {
    'es': { profile:['PersonalizaciÃ³n de perfil','Haz clic en tu avatar > Editar perfil'], wallpapers:['Fondos','Ajustes > Apariencia > Fondo de pantalla'], colors:['Colores de mensajes','Ajustes > PersonalizaciÃ³n'], stickers:['Stickers','Abre el selector de emojis y elige Stickers'], stickerMaker:['Creador de stickers','Herramientas > Creador de stickers'], serverBanner:['Banner del servidor','Ajustes del servidor > Vista general'], logs:['Registros','Ajustes del servidor > Registro de auditorÃ­a'], autoroles:['Roles automÃ¡ticos','Ajustes del servidor > Roles y automatizaciÃ³n'], loritta:['Herramientas Loritta','Herramientas > DiversiÃ³n (nativo)'], music:['MÃºsica','Canal de voz > abrir panel MÃºsica'], spotify:['Spotify','Perfil > Conexiones'], findFriends:['Buscar amigos','Haz clic en Buscar amigos, al lado de Explorar servidores'], themes:['Temas','Ajustes > Apariencia > Temas'], translate:['TraducciÃ³n','Haz clic en el icono de traducir en el chat'] },
    'fr': { profile:['Personnalisation du profil','Cliquez sur votre avatar > Modifier le profil'], wallpapers:['Fonds dâ€™Ã©cran','ParamÃ¨tres > Apparence > Fond dâ€™Ã©cran'], colors:['Couleurs des messages','ParamÃ¨tres > Personnalisation'], stickers:['Autocollants','Ouvrez le sÃ©lecteur dâ€™emojis et choisissez Autocollants'], stickerMaker:['CrÃ©ateur dâ€™autocollants','Outils > CrÃ©ateur dâ€™autocollants'], serverBanner:['BanniÃ¨re du serveur','ParamÃ¨tres du serveur > Vue dâ€™ensemble'], logs:['Journaux','ParamÃ¨tres du serveur > Journal dâ€™audit'], autoroles:['RÃ´les automatiques','ParamÃ¨tres du serveur > RÃ´les et automatisation'], loritta:['Outils Loritta','Outils > Fun (natif)'], music:['Musique','Salon vocal > ouvrir le panneau Musique'], spotify:['Spotify','Profil > Connexions'], findFriends:['Trouver des amis','Cliquez sur Trouver des amis, Ã  cÃ´tÃ© dâ€™Explorer les serveurs'], themes:['ThÃ¨mes','ParamÃ¨tres > Apparence > ThÃ¨mes'], translate:['Traduction','Cliquez sur lâ€™icÃ´ne de traduction dans le chat'] },
    'de': { profile:['Profil anpassen','Klicke auf deinen Avatar > Profil bearbeiten'], wallpapers:['HintergrÃ¼nde','Einstellungen > Design & Aussehen > Hintergrund'], colors:['Nachrichtenfarben','Einstellungen > Personalisierung'], stickers:['Sticker','Ã–ffne die Emoji-Auswahl und wÃ¤hle Sticker'], stickerMaker:['Sticker-Ersteller','Tools > Sticker-Ersteller'], serverBanner:['Server-Banner','Servereinstellungen > Ãœbersicht'], logs:['Audit-Log','Servereinstellungen > Audit-Log'], autoroles:['Auto-Rollen','Servereinstellungen > Rollen & Automatisierung'], loritta:['Loritta-Tools','Tools > SpaÃŸ (nativ)'], music:['Musik','Sprachkanal > Musik-Panel Ã¶ffnen'], spotify:['Spotify','Profil > VerknÃ¼pfungen'], findFriends:['Freunde finden','Klicke auf Freunde finden, neben Server entdecken'], themes:['Themes','Einstellungen > Design & Aussehen > Themes'], translate:['Ãœbersetzung','Klicke auf das Ãœbersetzen-Symbol im Chat'] }
  });

  function guideText(key) {
    const lang = state.lang;
    const dict = GUIDE_TEXT[lang] || GUIDE_TEXT['en-US'] || GUIDE_TEXT['pt-BR'];
    return dict[key] || GUIDE_TEXT['en-US'][key] || GUIDE_TEXT['pt-BR'][key] || [key,''];
  }

  function ensureApp() {
    // if still on login screen, log in first
    if (!state.loggedIn) {
      state.loggedIn = true; saveState();
      $('#login-screen').classList.add('hidden');
      $('#app').classList.remove('hidden');
      $('#app').setAttribute('aria-hidden','false');
      renderAll();
    }
  }

  function renderGuide(container, inSettings=false) {
    if (!container) return;
    container.innerHTML = GUIDE_ITEMS.map((it, idx) => {
      const [title, path] = guideText(it.key);
      return `
      <button class="novelty-card" data-guide-idx="${idx}" data-guide-settings="${inSettings?'1':'0'}">
        <div class="novelty-top">
          <div class="novelty-icon">${it.icon}</div>
          <span class="novelty-go">${esc(t('guide.go'))}</span>
        </div>
        <div class="novelty-title">${esc(title)}</div>
        <div class="novelty-path">${esc(path)}</div>
      </button>`;
    }).join('');
    container.querySelectorAll('[data-guide-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = GUIDE_ITEMS[Number(btn.dataset.guideIdx)];
        if (btn.dataset.guideSettings === '1') {
          // inside settings: close settings? some actions open settings themselves
          const action = item.action;
          // If action opens a settings panel, do it directly; else close settings
          const opensSettings = ['PersonalizaÃ§Ã£o de perfil','Wallpapers','Cores das mensagens','Banner de servidor','Logs','Cargos automÃ¡ticos','Ferramentas da Loritta','Spotify','Temas','Criador de figurinhas'].includes(item.title);
          if (!opensSettings) closeSettings();
          action();
        } else {
          // from login screen: set pending action and log in
          pendingGuideAction = item.action;
          // if not logged in, show a friendly nudge
          if (!state.loggedIn) {
            toast('FaÃ§a login para ir direto a este recurso. Vamos te levar lÃ¡!', 'success');
            highlightLogin();
          } else {
            item.action();
          }
        }
      });
    });
  }

  let pendingGuideAction = null;
  function highlightLogin() {
    const card = document.querySelector('.login-card');
    card.style.boxShadow = '0 0 0 2px rgba(212,22,42,.7), 0 20px 60px rgba(0,0,0,.45)';
    setTimeout(()=>{ card.style.boxShadow=''; }, 1400);
  }


  // ==================== MESSAGES / UPLOAD ====================
  function sendMessage(textOverride) {
    const input = $('#message-input');
    const text = (textOverride !== undefined ? textOverride : input.value).trim();
    if (!text) return;
    const msg = {
      id: uid(),
      author: state.user.name,
      avatar: state.user.avatar,
      color: state.user.nameColor || '#ff8b96',
      time: 'Agora',
      text: text
    };
    if (activeDM) {
      activeDM.messages.push(msg);
      activeDM.last = text.slice(0, 40);
    } else {
      const ch = getActiveChannel();
      if (!messagesByChannel[ch.id]) messagesByChannel[ch.id] = [];
      messagesByChannel[ch.id].push(msg);
    }
    if (textOverride === undefined) input.value = '';
    renderMessages();
    renderSidebar();
    maybeBotReply(text);
  }

  function maybeBotReply(text) {
    const lower = text.toLowerCase();
    if (activeDM) return;
    const ch = getActiveChannel();
    if (ch.id !== 'geral' && ch.id !== 'mÃ­dia') return;
    let reply = null;
    if (lower.includes('mÃºsica') || lower.includes('music') || lower.includes('tocar')) reply = 'ðŸŽµ Dica: abra o painel **MÃºsica** no topo (ou em uma sala de mÃºsica) para tocar YouTube/links com fila e playlists â€” nativo, sem bot.';
    else if (lower.includes('tema') || lower.includes('cor') || lower.includes('wallpaper')) reply = 'ðŸŽ¨ VocÃª pode personalizar tudo em **ConfiguraÃ§Ãµes > AparÃªncia**. Temas, cores, wallpaper, fontes e atÃ© CSS seguro!';
    else if (lower.includes('amigo') || lower.includes('friend')) reply = 'ðŸ¤ Use a aba **Procurar amigos** na barra lateral para encontrar pessoas com interesses em comum.';
    else if (lower.includes('nitro') || lower.includes('premium')) reply = 'âœ¨ No TucanCord nÃ£o existe Nitro nem Premium. Tudo Ã© grÃ¡tis para todos â€” GIF, banner, uploads de 500 MB, temas e mais.';
    if (!reply) return;
    setTimeout(() => {
      const botMsg = { id:uid(), author:'TucanBot', avatar:MEMBERS[5].avatar, color:'#ff7a86', bot:true, time:'Agora', text: reply };
      if (!messagesByChannel[ch.id]) messagesByChannel[ch.id] = [];
      messagesByChannel[ch.id].push(botMsg);
      if (state.activeChannelId === ch.id && state.activeView==='chat' && !activeDM) renderMessages();
    }, 700);
  }

  function handleFiles(files) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    for (const file of arr) {
      const max = 500 * 1024 * 1024;
      if (file.size > max) {
        toast(`"${file.name}" excede 500 MB.`, 'warn');
        continue;
      }
      const isImage = file.type.startsWith('image/');
      const url = isImage ? URL.createObjectURL(file) : '';
      const msg = {
        id: uid(),
        author: state.user.name,
        avatar: state.user.avatar,
        color: state.user.nameColor || '#ff8b96',
        time: 'Agora',
        text: isImage ? `Enviou uma imagem:` : `Enviou um arquivo:`,
        attachment: { kind: isImage ? 'image' : 'file', name: file.name, size: fmtBytes(file.size), url }
      };
      if (activeDM) { activeDM.messages.push(msg); activeDM.last = 'ðŸ“Ž ' + file.name; }
      else {
        const ch = getActiveChannel();
        if (!messagesByChannel[ch.id]) messagesByChannel[ch.id] = [];
        messagesByChannel[ch.id].push(msg);
      }
      toast(`Upload concluÃ­do: ${file.name} (${fmtBytes(file.size)}) â€” grÃ¡tis, atÃ© 500 MB.`, 'success');
    }
    renderMessages();
    renderSidebar();
  }

  // ==================== GLOBAL EVENTS ====================
  function bindEvents() {
    // Login
    $('#login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#login-email').value || '').trim();
      if (name && !name.includes('@')) { state.user.name = name; state.user.username = name.toLowerCase().replace(/[^a-z0-9_]/g,'').slice(0,18) || 'voce'; }
      else if (name.includes('@')) { state.user.email = name; state.user.username = name.split('@')[0]; state.user.name = state.user.username; }
      state.loggedIn = true;
      const wasFirst = !state.firstLoginDone;
      state.firstLoginDone = true;
      saveState();
      enterApp();
      if (pendingGuideAction) { const fn = pendingGuideAction; pendingGuideAction = null; setTimeout(fn, 200); }
      else if (wasFirst) { toast('Bem-vindo ao TucanCord! Explore as novidades no menu Ajuda.', 'success'); }
    });

    $('#language-select').addEventListener('change', (e) => {
      state.lang = e.target.value;
      saveState();
      applyI18n();
      // keep selects in sync
      const s2 = $('#settings-language-select'); if (s2) s2.value = state.lang;
    });
    $('#register-link').addEventListener('click', (e)=>{ e.preventDefault(); toast('Registro demo: use qualquer e-mail e senha para entrar.', 'success'); });
    $('#forgot-link').addEventListener('click', (e)=>{ e.preventDefault(); toast('RecuperaÃ§Ã£o de senha (demo): verifique seu e-mail.', 'success'); });

    // Sidebar nav
    $$('.sidebar-nav-item[data-nav]').forEach(btn => btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      if (nav === 'home') { activeDM = null; showView('home-dms'); $('#member-list').style.display='none'; $('#topbar-icon').textContent='ðŸ‘¥'; $('#topbar-title').textContent=t('nav.friends'); $('#topbar-topic').textContent='Suas conversas e amigos.'; renderSidebar(); renderMessagesHome(); return; }
      if (nav === 'nitro-free') { activeDM=null; showView('nitro-free'); return; }
      if (nav === 'shop') { activeDM=null; showView('shop'); return; }
    }));

    // Server rail
    $('#home-pill').addEventListener('click', () => { activeDM=null; showView('home-dms'); $('#topbar-icon').textContent='ðŸ‘¥'; $('#topbar-title').textContent=t('nav.friends'); $('#topbar-topic').textContent='Suas conversas e amigos.'; renderSidebar(); renderMessagesHome(); $('#member-list').style.display='none'; });
    $('#rail-explore').addEventListener('click', () => showView('explore'));
    $('#rail-find-friends').addEventListener('click', () => showView('find-friends'));
    $('#add-server-btn').addEventListener('click', () => openModal('Adicionar um servidor', `<div class="form-grid"><label class="field"><span>Nome do servidor</span><input class="setting-input" id="new-srv-name" placeholder="Meu servidor"></label><p class="setting-desc">Crie um servidor com canais, cargos, banners, automaÃ§Ãµes e mais â€” tudo grÃ¡tis.</p></div>`, `<button class="btn-ghost" id="ns-c">Cancelar</button><button class="btn-primary" id="ns-s">Criar</button>`) || (($('#ns-c').onclick=closeModal), ($('#ns-s').onclick=()=>{ const name=$('#new-srv-name').value.trim()||'Novo servidor'; const id='s_'+uid(); SERVERS.push({id,name,icon:'',letter:name.slice(0,2).toUpperCase(),color:'#d4162a',banner:'linear-gradient(120deg,#6e0f18,#d4162a,#ff7a5a)',desc:'Novo servidor no TucanCord.',members:1,online:1,tag:'community'}); CHANNELS[id]=[{cat:'TEXTO'},{id:id+'-geral',name:'geral',type:'text',topic:'Bem-vindo!'},{cat:'VOZ'},{id:id+'-voz',name:'Sala de voz',type:'voice',topic:'Conversa por voz'}]; messagesByChannel[id+'-geral']=[{id:uid(),author:'TucanBot',avatar:MEMBERS[5].avatar,color:'#ff7a86',bot:true,time:'Agora',text:`Servidor **${name}** criado! Personalize cargos, canais, banner e automaÃ§Ãµes nas configuraÃ§Ãµes.`}]; closeModal(); renderServers(); openServer(id); toast('Servidor criado!', 'success'); })));

    // Delegation
    document.body.addEventListener('click', (e) => {
      const serverBtn = e.target.closest('[data-server]');
      if (serverBtn) { openServer(serverBtn.dataset.server); return; }
      const channelBtn = e.target.closest('[data-channel]');
      if (channelBtn) { openChannel(channelBtn.dataset.channel); closeMobileSidebar(); return; }
      const dmBtn = e.target.closest('[data-dm]');
      if (dmBtn) { openDM(dmBtn.dataset.dm); closeMobileSidebar(); return; }
      const memberBtn = e.target.closest('[data-member]');
      if (memberBtn) { const m = memberBtn.dataset.member==='me' ? {id:'me'} : MEMBERS.find(x=>x.id===memberBtn.dataset.member); if(m) openProfilePopover(m); return; }
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn && (navBtn.id==='tb-notifs' || navBtn.closest('.server-rail'))) {
        // handled above for rail; tb-notifs
      }
      if (e.target.closest('#tb-notifs')) { showView('notifications'); return; }
      const installThemeBtn = e.target.closest('[data-install-theme]');
      if (installThemeBtn) { installTheme(installThemeBtn.dataset.installTheme); return; }
      const previewThemeBtn = e.target.closest('[data-preview-theme]');
      if (previewThemeBtn) { installTheme(previewThemeBtn.dataset.previewTheme); return; }
      const queueItem = e.target.closest('[data-queue-index]');
      if (queueItem) { playMusic(Number(queueItem.dataset.queueIndex)); return; }
      const friendAdd = e.target.closest('[data-friend-add]');
      if (friendAdd) { toast('Pedido de amizade enviado! (demo)', 'success'); return; }
      const friendView = e.target.closest('[data-friend-view]');
      if (friendView) { const p = state.friendPosts.find(x=>x.id===friendView.dataset.friendView); if(p) openProfilePopover({id:p.id,name:p.name,username:p.username.replace(/#.*$/,''),avatar:p.avatar,color:'#fff',bio:p.bio,status:p.status,activity:p.pref,game:p.games.join(', ')}); return; }
      const friendReport = e.target.closest('[data-friend-report]');
      if (friendReport) { toast('DenÃºncia enviada para moderaÃ§Ã£o. Obrigado por ajudar a manter o TucanCord seguro.', 'success'); return; }
      const recoAdd = e.target.closest('[data-reco-add]');
      if (recoAdd) { toast('Pedido de amizade enviado!', 'success'); return; }
      const msgAction = e.target.closest('[data-msg-action]');
      if (msgAction) {
        const id = msgAction.dataset.id;
        const action = msgAction.dataset.msgAction;
        if (action === 'pin') toast('Mensagem fixada! (demo)', 'success');
        if (action === 'reply') { $('#message-input').focus(); $('#message-input').value = '> respondendo... '; toast('Respondendo Ã  mensagem.'); }
        if (action === 'react') { toast('ReaÃ§Ã£o adicionada! (demo)', 'success'); }
        return;
      }
      // close popovers when clicking outside
      if (!e.target.closest('.profile-popover') && !e.target.closest('[data-member]') && !e.target.closest('[data-friend-view]') && !e.target.closest('[data-user-open]')) {
        $('#profile-popover').classList.add('hidden');
      }
      if (!e.target.closest('#picker-pop') && !e.target.closest('#btn-emoji') && !e.target.closest('#btn-sticker') && !e.target.closest('#btn-gif')) {
        closePicker();
      }
    });

    // topbar / composer
    $('#tb-help').addEventListener('click', () => openSettings('whatsnew'));
    $('#tb-members').addEventListener('click', () => $('#member-list').classList.toggle('show-mobile'));
    $('#tb-voice').addEventListener('click', () => openCall('voice'));
    $('#tb-video').addEventListener('click', () => openCall('video'));
    $('#tb-pin').addEventListener('click', () => toast('Mensagens fixadas: 2 mensagens fixadas neste canal (demo).'));
    $('#btn-open-settings').addEventListener('click', () => openSettings('account'));
    $('#settings-close').addEventListener('click', closeSettings);
    $('#settings-overlay').addEventListener('click', (e) => { if (e.target === $('#settings-overlay')) closeSettings(); });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-overlay').addEventListener('click', (e) => { if (e.target === $('#modal-overlay')) closeModal(); });
    $('#btn-attach').addEventListener('click', () => $('#file-input').click());
    $('#file-input').addEventListener('change', (e) => { handleFiles(e.target.files); e.target.value=''; });
    $('#btn-emoji').addEventListener('click', (e)=>{ e.stopPropagation(); openEmojiPicker(); });
    $('#btn-sticker').addEventListener('click', (e)=>{ e.stopPropagation(); openStickerPicker(); });
    $('#btn-gif').addEventListener('click', (e)=>{ e.stopPropagation(); openGifPicker(); });
    $('#btn-translate').addEventListener('click', translateLastMessage);

    $('#message-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
    $('#message-input').addEventListener('input', autoResizeTextarea);

    // settings sidebar
    $$('.settings-item[data-settings]').forEach(btn => btn.addEventListener('click', () => {
      $$('.settings-item[data-settings]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderSettingsPanel(btn.dataset.settings);
    }));
    $('#settings-logout').addEventListener('click', () => { closeSettings(); logout(); });

    // music
    $('#music-close').addEventListener('click', closeMusicPanel);
    $('#music-search-btn').addEventListener('click', addTrackFromInput);
    $('#music-search-input').addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); addTrackFromInput(); }});
    $('#music-toggle').addEventListener('click', toggleMusic);
    $('#music-next').addEventListener('click', nextTrack);
    $('#music-prev').addEventListener('click', prevTrack);
    $$('.music-tab').forEach(tab => tab.addEventListener('click', () => {
      $$('.music-tab').forEach(t=>t.classList.remove('active')); tab.classList.add('active');
      $('#music-queue-list').classList.toggle('hidden', tab.dataset.mtab !== 'queue');
      $('#music-playlists').classList.toggle('hidden', tab.dataset.mtab !== 'playlists');
    }));

    // call
    $('#call-hangup').addEventListener('click', closeCall);
    $('#call-mic').addEventListener('click', (e)=>{ callState.muted=!callState.muted; e.currentTarget.classList.toggle('active', callState.muted); renderCallTiles(); toast(callState.muted?'Microfone mutado.':'Microfone ativado.'); });
    $('#call-cam').addEventListener('click', (e)=>{ callState.cam=!callState.cam; e.currentTarget.classList.toggle('active', callState.cam); toast(callState.cam?'CÃ¢mera ligada (demo).':'CÃ¢mera desligada.'); });
    $('#call-screen').addEventListener('click', ()=>{ callState.screen=!callState.screen; renderCallTiles(); toast(callState.screen?'Compartilhamento de tela iniciado (demo).':'Compartilhamento de tela encerrado.'); });
    $('#call-music').addEventListener('click', openMusicPanel);
    $('#call-effects').addEventListener('click', ()=>toast('Efeitos: reduÃ§Ã£o de ruÃ­do, supressÃ£o de eco, filtros de cÃ¢mera e fundos virtuais disponÃ­veis.', 'success'));

    // explore filters
    $$('#explore-tags .tag').forEach(tag => tag.addEventListener('click', () => {
      $$('#explore-tags .tag').forEach(t=>t.classList.remove('active')); tag.classList.add('active');
      renderExplore(tag.dataset.tag, $('#explore-search-input').value);
    }));
    $('#explore-search-btn').addEventListener('click', () => { const active=$('#explore-tags .tag.active'); renderExplore(active?.dataset.tag||'all', $('#explore-search-input').value); });
    $('#explore-search-input').addEventListener('keydown', (e)=>{ if(e.key==='Enter') $('#explore-search-btn').click(); });

    // friend filters
    $('#btn-create-friend-post').addEventListener('click', openFriendPostModal);
    $('#friend-filter-text').addEventListener('input', renderFriendPosts);
    $('#friend-filter-lang').addEventListener('change', renderFriendPosts);
    $('#friend-filter-game').addEventListener('change', renderFriendPosts);

    // notifications filter
    $$('.notif-filters .tag').forEach(tag => tag.addEventListener('click', () => { $$('.notif-filters .tag').forEach(t=>t.classList.remove('active')); tag.classList.add('active'); renderNotifications(tag.dataset.notif); }));

    // activities
    document.body.addEventListener('click', (e) => {
      const openMusic = e.target.closest('[data-open-music]');
      if (openMusic) { openMusicPanel(); return; }
      const action = e.target.closest('[data-action]')?.dataset.action;
      if (action === 'demo-watch') toast('Assistir juntos: sala sincronizada pronta (demo).', 'success');
      if (action === 'demo-game') toast('Minijogos: escolha um jogo na chamada (demo).', 'success');
      if (action === 'demo-event') { openSettings('srv-community'); toast('Crie e agende eventos em Comunidade.', 'success'); }
    });

    // global search
    $('#global-search-input').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const q = e.target.value.trim().toLowerCase();
      if (!q) return;
      // simple search: channels, members, DMs
      const ch = getChannels().find(c => c.name && c.name.toLowerCase().includes(q));
      if (ch) { openChannel(ch.id); e.target.value=''; return; }
      const dm = DM_THREADS.find(d => d.name.toLowerCase().includes(q));
      if (dm) { openDM(dm.id); e.target.value=''; return; }
      if (q.includes('amig')) { showView('find-friends'); e.target.value=''; return; }
      if (q.includes('config') || q.includes('setting')) { openSettings('account'); e.target.value=''; return; }
      toast(`Busca por "${e.target.value}": resultados em mensagens, membros, canais e arquivos (demo).`, 'success');
    });

    // mobile
    $('#mobile-menu-btn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
    $('#quick-search-btn').addEventListener('click', () => { $('#global-search-input').focus(); toast('Dica: use a busca no topo para encontrar mensagens, membros e canais.'); });

    // user panel
    $('#user-panel-left').addEventListener('click', () => openProfilePopover({id:'me'}));
    $('#btn-mute-mic').addEventListener('click', (e)=>{ callState.muted=!callState.muted; e.currentTarget.style.color = callState.muted ? '#f23f43' : ''; toast(callState.muted?'Microfone desativado.':'Microfone ativado.'); });
    $('#btn-deafen').addEventListener('click', (e)=>{ const on = e.currentTarget.dataset.on==='1'; e.currentTarget.dataset.on = on?'0':'1'; e.currentTarget.style.color = on ? '' : '#f23f43'; toast(on?'Ãudio ativado.':'Ãudio desativado.'); });

    // keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); closePicker(); closeSettings(); $('#profile-popover').classList.add('hidden'); const cm=$('#context-menu'); if(cm) cm.classList.add('hidden'); }
      if ((e.ctrlKey || e.metaKey) && e.key === ',') { e.preventDefault(); if (state.loggedIn) { $('#settings-overlay').classList.contains('hidden') ? openSettings('account') : closeSettings(); } }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#global-search-input')?.focus(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') { e.preventDefault(); $('#member-list').classList.toggle('show-mobile'); }
    });

    // ==================== CONTEXT MENU (Discord-like) ====================
    const ctxMenu = $('#context-menu');
    function showCtxMenu(x, y, items) {
      ctxMenu.innerHTML = items.map(it => {
        if (it.sep) return '<div class="ctx-sep"></div>';
        if (it.label) return '<div class="ctx-label">' + esc(it.label) + '</div>';
        return '<button class="ctx-item ' + (it.danger?'danger':'') + (it.muted?' muted-hint':'') + '" data-ctx="' + esc(it.id) + '">' +
          (it.icon ? '<span class="ctx-ico">' + it.icon + '</span>' : '') +
          '<span class="ctx-text">' + esc(it.text) + '</span></button>';
      }).join('');
      ctxMenu.classList.remove('hidden');
      // position after render so we can measure
      const pad = 8;
      const w = Math.max(200, ctxMenu.offsetWidth || 220);
      const h = Math.min(ctxMenu.offsetHeight || 200, window.innerHeight - pad*2);
      let left = x, top = y;
      if (left + w > window.innerWidth - pad) left = Math.max(pad, window.innerWidth - w - pad);
      if (top + h > window.innerHeight - pad) top = Math.max(pad, window.innerHeight - h - pad);
      if (top < pad) top = pad;
      ctxMenu.style.left = left + 'px';
      ctxMenu.style.top = top + 'px';
      ctxMenu.style.maxHeight = (window.innerHeight - pad*2) + 'px';
      // bind
      ctxMenu.querySelectorAll('[data-ctx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ctx');
          hideCtxMenu();
          const item = items.find(x => x.id === id);
          if (item && item.onClick) item.onClick();
        });
      });
    }
    function hideCtxMenu(){ ctxMenu.classList.add('hidden'); ctxMenu.innerHTML=''; }
    function copyText(text){ navigator.clipboard?.writeText(String(text||'')).catch(()=>{}); toast(t('msg.copied') || 'Copiado.'); }
    function fakeLink(path){ return 'https://tucancord.app/' + String(path||'').replace(/^\/+/, ''); }

    function openContextForTarget(target, x, y) {
      const msg = target.closest('.message-group');
      const channelEl = target.closest('.channel-item[data-channel]');
      const dmEl = target.closest('.channel-item[data-dm]');
      const serverEl = target.closest('.server-pill[data-server]');
      const memberEl = target.closest('.member-item[data-member]');
      const catEl = !channelEl && !dmEl ? target.closest('.channel-category[data-cat]') : null;
      const homePill = target.closest('#home-pill');

      if (msg) {
        const text = msg.querySelector('.msg-text')?.innerText || '';
        const author = msg.querySelector('.msg-author')?.innerText || '';
        showCtxMenu(x, y, [
          { id:'add-react', icon:'😀', text: t('ctx.addReaction'), onClick:()=> { const first = msg.querySelector('[data-msg-action="react"]'); if(first) first.click(); else toast('Reação adicionada! (demo)', 'success'); } },
          { id:'reply', icon:'↩', text: t('msg.reply'), onClick:()=> $('#message-input').focus() },
          { id:'pin', icon:'📌', text: t('msg.pin'), onClick:()=> toast('Mensagem fixada! (demo)', 'success') },
          { sep:true },
          { id:'mark-unread', icon:'●', text: t('ctx.markUnread'), onClick:()=> { const ch = getActiveChannel(); if(activeDM) { markDmRead(activeDM.id,false); } else if(ch) { markChannelRead(ch.id,false); } renderSidebar(); renderServers(); toast(t('ctx.markUnread')+' ✓', 'success'); } },
          { id:'copy-text', icon:'⎘', text: t('msg.copy'), onClick:()=> copyText(text) },
          { id:'copy-link', icon:'🔗', text: t('ctx.copyLink'), onClick:()=> copyText(fakeLink('channels/'+(state.activeServerId||'dm')+'/'+(activeDM?activeDM.id:state.activeChannelId))) },
          { sep:true },
          { id:'translate', icon:'🌐', text: t('msg.translate'), onClick:()=> translateMessageEl(msg) },
          { id:'copy-msg-id', icon:'#', text: t('ctx.copyId'), onClick:()=> copyText(msg.dataset.mid || ('msg-'+Date.now())) }
        ]);
        return true;
      }

      if (channelEl) {
        const chId = channelEl.dataset.channel;
        const ch = getChannels().find(c=>c.id===chId);
        if (!ch) return false;
        const unread = isChannelUnread(chId);
        const muted = isMutedChannel(chId);
        showCtxMenu(x, y, [
          { id:'mark-read', icon:'✓', text: t('ctx.markRead'), onClick:()=> { markChannelRead(chId,true); const sid=state.activeServerId; const allRead=(CHANNELS[sid]||[]).filter(c=>!c.cat).every(c=>!isChannelUnread(c.id)); if(allRead) state.readState.servers[sid]='read'; saveState(); renderSidebar(); renderServers(); toast(t('ctx.markRead')+' ✓','success'); } , muted: !unread },
          { sep:true },
          { id:'mute', icon: muted?'🔔':'🔕', text: muted ? t('ctx.unmute') : t('ctx.mute'), onClick:()=> { toggleMuteChannel(chId); renderSidebar(); renderServers(); toast((isMutedChannel(chId)?t('ctx.mute'):t('ctx.unmute'))+' ✓','success'); } },
          { id:'notif', icon:'⚙', text: t('ctx.notifSettings'), onClick:()=> openSettings('notifications') },
          { sep:true },
          { id:'invite', icon:'➕', text: t('ctx.invite'), onClick:()=> toast('Convite copiado! (demo): '+fakeLink('invite/tucancord'), 'success') },
          { id:'copy-link', icon:'🔗', text: t('ctx.copyLink'), onClick:()=> copyText(fakeLink('channels/'+state.activeServerId+'/'+chId)) },
          { id:'copy-id', icon:'#', text: t('ctx.copyId'), onClick:()=> copyText(chId) },
          { sep:true },
          { id:'edit', icon:'✎', text: t('ctx.channelSettings'), onClick:()=> openSettings('srv-channels') }
        ]);
        return true;
      }

      if (dmEl) {
        const dmId = dmEl.dataset.dm;
        const dm = DM_THREADS.find(d=>d.id===dmId);
        if (!dm) return false;
        const unread = isDmUnread(dmId);
        const muted = isMutedDm(dmId);
        showCtxMenu(x, y, [
          { id:'mark-read', icon:'✓', text: t('ctx.markRead'), onClick:()=> { markDmRead(dmId,true); renderSidebar(); renderServers(); toast(t('ctx.markRead')+' ✓','success'); } },
          { id:'profile', icon:'👤', text: t('ctx.profile'), onClick:()=> { const m = MEMBERS.find(x=>x.id===dm.userId) || {id:dm.userId,name:dm.name,avatar:dm.avatar,color:dm.color,role:'Membro',status:dm.status,about:'',tags:[]}; openProfilePopover(m); } },
          { sep:true },
          { id:'mute', icon: muted?'🔔':'🔕', text: muted ? t('ctx.unmute') : t('ctx.muteDm'), onClick:()=> { toggleMuteDm(dmId); renderSidebar(); toast((isMutedDm(dmId)?t('ctx.mute'):t('ctx.unmute'))+' ✓','success'); } },
          { id:'close', icon:'✕', text: t('ctx.closeDm'), onClick:()=> { if(activeDM && activeDM.id===dmId){ activeDM=null; showView('home-dms'); } renderSidebar(); renderServers(); toast('Conversa fechada (demo).'); } },
          { sep:true },
          { id:'copy-id', icon:'#', text: t('ctx.copyUserId'), onClick:()=> copyText(dm.userId || dmId) }
        ]);
        return true;
      }

      if (serverEl) {
        const sid = serverEl.dataset.server;
        const srv = SERVERS.find(sv=>sv.id===sid);
        if (!srv) return false;
        const muted = isMutedServer(sid);
        showCtxMenu(x, y, [
          { id:'mark-read', icon:'✓', text: t('ctx.markServerRead'), onClick:()=> { markServerRead(sid,true); renderSidebar(); renderServers(); toast(t('ctx.markRead')+' ✓','success'); } },
          { sep:true },
          { id:'invite', icon:'➕', text: t('ctx.invite'), onClick:()=> { copyText(fakeLink('invite/'+sid)); } },
          { id:'mute', icon: muted?'🔔':'🔕', text: muted ? t('ctx.unmute') : t('ctx.mute'), onClick:()=> { toggleMuteServer(sid); renderServers(); toast((isMutedServer(sid)?t('ctx.mute'):t('ctx.unmute'))+' ✓','success'); } },
          { id:'notif', icon:'⚙', text: t('ctx.notifSettings'), onClick:()=> openSettings('notifications') },
          { sep:true },
          { id:'settings', icon:'🛠', text: t('ctx.serverSettings'), onClick:()=> { openServer(sid); openSettings('srv-overview'); } },
          { id:'create-ch', icon:'＋', text: t('ctx.createChannel'), onClick:()=> { openServer(sid); openSettings('srv-channels'); toast('Crie canais em Configurações do servidor.', 'success'); } },
          { sep:true },
          { id:'copy-id', icon:'#', text: t('ctx.copyId'), onClick:()=> copyText(sid) },
          { id:'leave', icon:'🚪', text: t('ctx.leaveServer'), danger:true, onClick:()=> { if(sid==='tucancord'){ toast('Você não pode sair do servidor oficial do TucanCord (demo).','warn'); return; } const idx=SERVERS.findIndex(x=>x.id===sid); if(idx>-1){ SERVERS.splice(idx,1); if(state.activeServerId===sid){ openServer('tucancord'); } renderServers(); renderSidebar(); toast('Você saiu do servidor.','success'); } } }
        ]);
        return true;
      }

      if (memberEl) {
        const mid = memberEl.dataset.member;
        const m = (mid==='me') ? {id:'me', name: state.user.name, avatar: state.user.avatar, color: state.theme.accent2, role:'Você', status: state.user.status||'online', about: state.user.about||'', tags: state.user.tags||[]} : MEMBERS.find(x=>x.id===mid);
        if (!m) return false;
        const items = [
          { id:'profile', icon:'👤', text: t('ctx.profile'), onClick:()=> openProfilePopover(m) },
          { id:'mention', icon:'@', text: t('ctx.mention'), onClick:()=> { const inp=$('#message-input'); inp.value = (inp.value? inp.value+' ' : '') + '@' + m.name + ' '; inp.focus(); } },
          { id:'msg', icon:'💬', text: t('ctx.messageUser'), onClick:()=> { const dm = DM_THREADS.find(d=>d.userId===m.id); if(dm) openDM(dm.id); else toast('DM indisponível nesta demo.'); } },
          { sep:true },
          { id:'add-friend', icon:'➕', text: t('ctx.addFriend'), onClick:()=> toast('Pedido de amizade enviado para '+m.name+'! (demo)', 'success') },
          { id:'copy-id', icon:'#', text: t('ctx.copyUserId'), onClick:()=> copyText(m.id) }
        ];
        if (m.id !== 'me' && !m.bot) items.push({ id:'block', icon:'⛔', text: t('ctx.block'), danger:true, onClick:()=> { if(!state.blockedUsers.includes(m.id)) state.blockedUsers.push(m.id); saveState(); toast(m.name+' bloqueado(a). (demo)', 'warn'); } });
        showCtxMenu(x, y, items);
        return true;
      }

      if (catEl) {
        const cat = catEl.dataset.cat || '';
        showCtxMenu(x, y, [
          { id:'mark-read', icon:'✓', text: t('ctx.markRead'), onClick:()=> { const chs=getChannels()||[]; let inCat=false; const target=cat; chs.forEach(c=>{ if(c.cat){ inCat = (c.cat===target); return; } if(inCat) markChannelRead(c.id,true); }); const sid=state.activeServerId; const allRead=chs.filter(c=>!c.cat).every(c=>!isChannelUnread(c.id)); if(allRead) state.readState.servers[sid]='read'; saveState(); renderSidebar(); renderServers(); toast(t('ctx.markRead')+' ✓','success'); } },
          { id:'create', icon:'＋', text: t('ctx.createChannel'), onClick:()=> openSettings('srv-channels') }
        ]);
        return true;
      }

      if (homePill) {
        showCtxMenu(x, y, [
          { id:'mark-read', icon:'✓', text: t('ctx.markServerRead'), onClick:()=> { DM_THREADS.forEach(dm=>markDmRead(dm.id,true)); renderSidebar(); renderServers(); toast(t('ctx.markRead')+' ✓','success'); } },
          { id:'msg', icon:'💬', text: t('nav.friends'), onClick:()=> { activeDM=null; showView('home-dms'); } }
        ]);
        return true;
      }
      return false;
    }

    // Right click (desktop)
    document.body.addEventListener('contextmenu', (e) => {
      const handled = openContextForTarget(e.target, e.clientX, e.clientY);
      if (handled) e.preventDefault();
    });

    // Long press (mobile / touch) -> same menus
    let touchTimer = null;
    let touchStartXY = null;
    let touchTarget = null;
    let touchMoved = false;
    const LONG_PRESS_MS = 480;
    function clearTouchTimer(){ if(touchTimer){ clearTimeout(touchTimer); touchTimer=null; } }
    document.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      touchStartXY = { x: t.clientX, y: t.clientY };
      touchTarget = e.target;
      touchMoved = false;
      clearTouchTimer();
      touchTimer = setTimeout(() => {
        touchTimer = null;
        if (touchMoved || !touchTarget) return;
        const handled = openContextForTarget(touchTarget, touchStartXY.x, touchStartXY.y);
        if (handled) {
          // prevent follow-up click/selection when menu opened
          touchTarget.__suppressNextClick = true;
        }
      }, LONG_PRESS_MS);
    }, {passive: true});
    document.addEventListener('touchmove', (e) => {
      if (!touchStartXY || !e.touches || !e.touches.length) return;
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - touchStartXY.x);
      const dy = Math.abs(t.clientY - touchStartXY.y);
      if (dx > 8 || dy > 8) { touchMoved = true; clearTouchTimer(); }
    }, {passive: true});
    document.addEventListener('touchend', (e) => {
      // if menu was shown, suppress the synthetic click
      if (touchTarget && touchTarget.__suppressNextClick) {
        e.preventDefault?.();
        setTimeout(()=>{ if(touchTarget) touchTarget.__suppressNextClick = false; }, 0);
      }
      clearTouchTimer();
    }, {passive: false});
    document.addEventListener('touchcancel', clearTouchTimer, {passive: true});

    // close context menu
    document.addEventListener('click', (e) => { if (!e.target.closest('.context-menu')) hideCtxMenu(); });
    document.addEventListener('scroll', () => hideCtxMenu(), true);
    window.addEventListener('resize', () => hideCtxMenu());
    // open music from sidebar nav? no, but from other places
    // clicking server list avatars in DM area etc handled by delegation
  }

  function closeMobileSidebar() { $('#sidebar').classList.remove('open'); }
  function autoResizeTextarea() { const ta = $('#message-input'); ta.style.height='auto'; ta.style.height = Math.min(200, ta.scrollHeight) + 'px'; }

  function renderMessagesHome() {
    // show a friendly home view in chat area when on DMs home
    $('#view-chat').classList.add('active-view');
    $('#messages').innerHTML = `
      <div style="padding:28px 24px;">
        <h2 style="font-size:28px;font-weight:800;color:#fff;margin-bottom:8px;">${esc(t('nav.friends'))}</h2>
        <p style="color:#b5bac1;margin-bottom:22px;">Gerencie seus amigos, mensagens diretas e recomendaÃ§Ãµes.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;">
          ${DM_THREADS.map(dm => `
            <div class="friend-card" style="cursor:pointer;" data-open-dm="${dm.id}">
              <div class="friend-card-top">
                <img class="friend-card-avatar" src="${esc(dm.avatar)}" alt="${esc(dm.name)}">
                <div><div class="friend-card-name">${esc(dm.name)}</div><div class="friend-card-user">@${esc(dm.name.toLowerCase())}</div></div>
              </div>
              <div class="friend-card-bio" style="min-height:auto;">${esc(dm.last)}</div>
              <div class="friend-card-actions"><button class="btn-primary" data-open-dm-btn="${dm.id}">Mensagem</button></div>
            </div>
          `).join('')}
        </div>
        <div class="panel-card" style="margin-top:22px;max-width:900px;">
          <h3>Atividades dos amigos</h3>
          <div class="activity-feed">${MEMBERS.filter(m=>!m.bot).map(m=>`<div class="activity-feed-item"><img src="${esc(m.avatar)}"><div><div class="af-name">${esc(m.name)}</div><div class="af-desc">${esc(m.activity||'')}</div></div></div>`).join('')}</div>
        </div>
      </div>`;
    $$('#messages [data-open-dm], #messages [data-open-dm-btn]').forEach(el => el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.dataset.openDm || el.dataset.openDmBtn;
      openDM(id);
    }));
  }

  function translateLastMessage() {
    const msgs = $$('.message-group');
    const last = msgs[msgs.length-1];
    if (!last) { toast('Nenhuma mensagem para traduzir.'); return; }
    translateMessageEl(last);
  }
  function translateMessageEl(el) {
    const textEl = el.querySelector('.msg-text');
    if (!textEl) return;
    if (textEl.dataset.translated === '1') {
      textEl.innerHTML = textEl.dataset.original;
      textEl.dataset.translated = '0';
      toast('Texto original restaurado.');
      return;
    }
    const original = textEl.innerHTML;
    const plain = textEl.innerText;
    // demo translation: show a "translated" label and a simple simulated translation
    const langName = (LANGS.find(l=>l.code===state.lang)||{}).name || state.lang;
    const fake = demoTranslate(plain, state.lang);
    textEl.dataset.original = original;
    textEl.dataset.translated = '1';
    textEl.innerHTML = `<div style="font-size:11px;color:#949ba4;margin-bottom:6px;">ðŸŒ Traduzido para ${esc(langName)} â€¢ <span class="link-accent" data-restore-translation="1">ver original</span></div>${esc(fake).replace(/\n/g,'<br>')}`;
    textEl.querySelector('[data-restore-translation]')?.addEventListener('click', (e)=>{ e.stopPropagation(); textEl.innerHTML = original; textEl.dataset.translated='0'; });
  }
  function demoTranslate(text, lang) {
    // Simple demo: prefix based on language to show the feature exists and works
    const prefixes = { 'en-US':'[Translated] ', 'en-GB':'[Translated] ', 'es':'[Traducido] ', 'fr':'[Traduit] ', 'de':'[Ãœbersetzt] ', 'it':'[Tradotto] ', 'ru':'[ÐŸÐµÑ€ÐµÐ²Ð¾Ð´] ', 'ja':'[ç¿»è¨³] ', 'ko':'[ë²ˆì—­] ', 'zh-CN':'[ç¿»è¯‘] ', 'zh-TW':'[ç¿»è­¯] ', 'pt-BR':'[Traduzido] ', 'pt-PT':'[Traduzido] ' };
    const p = prefixes[lang] || '[Translated] ';
    return p + text;
  }

  // ==================== INIT ====================
  function renderAll() {
    applyTheme();
    applyI18n();
    renderServers();
    renderSidebar();
    renderTopbar();
    renderMessages();
    renderMembers();
    renderExplore();
    renderFriendPosts();
    renderNotifications();
    renderActivityFeed();
    renderFreeGrid();
    renderThemeGallery();
    renderMusic();
    $('#me-name').textContent = state.user.name;
    $('#me-avatar').src = state.user.avatar;
    $('#me-status-text').textContent = t('status.' + (state.user.status||'online'));
    $('#me-status-dot').className = 'status-dot ' + (state.user.status||'online');
    $('#language-select').value = state.lang;
  }

  function enterApp() {
    $('#login-screen').classList.add('hidden');
    $('#app').classList.remove('hidden');
    $('#app').setAttribute('aria-hidden','false');
    renderAll();
    showView(state.activeView && state.activeView !== 'chat' ? state.activeView : 'chat');
    if (state.activeView === 'chat' && !activeDM) openChannel(state.activeChannelId || 'geral');
  }

  function logout() {
    state.loggedIn = false;
    saveState();
    closeCall();
    closeMusicPanel();
    $('#app').classList.add('hidden');
    $('#login-screen').classList.remove('hidden');
    toast('VocÃª saiu da sua conta (demo).');
  }

  function init() {
    // sync language select
    $('#language-select').value = state.lang;
    applyI18n();
    renderGuide($('#novelties-grid'), false);
    bindEvents();
    applyTheme();

    // If already logged in, go straight to app
    if (state.loggedIn) {
      enterApp();
      // If there was a pending guide action stored? (not stored) ignore
    } else {
      // show login screen (default)
      $('#login-screen').classList.remove('hidden');
      $('#app').classList.add('hidden');
    }

    // expose for debug
    window.TucanCord = { state, openSettings, showView, openMusicPanel, openCall };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();




