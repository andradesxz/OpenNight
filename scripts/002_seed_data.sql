-- Inserindo bares e estabelecimentos REAIS de São Paulo
INSERT INTO public.locais (nome, slug, categoria, descricao, endereco, bairro, latitude, longitude, preco, horario_abertura, horario_fechamento, dias_funcionamento, instagram, foto_capa, fotos, tags, destaque, verificado, media_avaliacoes, total_avaliacoes) VALUES

-- BARES ICÔNICOS
('Bar do Beco', 'bar-do-beco', 'bar', 'Bar tradicional no Beco do Batman, famoso pelos grafites e ambiente descolado. Ótimos drinks e petiscos.', 'R. Gonçalo Afonso, 177 - Vila Madalena', 'Vila Madalena', -23.556789, -46.690234, '$$', '18:00', '02:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@bardodobeco', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', ARRAY['https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800'], ARRAY['drinks', 'grafite', 'arte', 'petiscos'], true, true, 4.5, 234),

('Veloso Bar', 'veloso-bar', 'bar', 'Tradicional boteco paulistano desde 1958. Famoso pela coxinha e pelo chopp bem gelado. Ambiente autêntico de boteco.', 'R. Conceição Veloso, 54 - Vila Mariana', 'Vila Mariana', -23.593456, -46.634567, '$', '11:00', '00:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@velosobar', 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800', ARRAY['https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800'], ARRAY['boteco', 'tradicional', 'coxinha', 'chopp'], true, true, 4.7, 567),

('SubAstor', 'subastor', 'bar', 'Bar secreto escondido atrás de uma geladeira. Drinks autorais premiados internacionalmente. Atmosfera speakeasy.', 'R. Delfina, 163 - Vila Madalena', 'Vila Madalena', -23.558123, -46.689456, '$$$', '19:00', '03:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@subastor', 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800', ARRAY['https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800'], ARRAY['speakeasy', 'drinks autorais', 'secreto', 'premium'], true, true, 4.8, 892),

('Pitico', 'pitico', 'bar', 'Bar descolado em Pinheiros com ótima carta de drinks e petiscos criativos. Ambiente moderno e jovem.', 'R. Ferreira de Araújo, 790 - Pinheiros', 'Pinheiros', -23.563789, -46.682345, '$$', '18:00', '01:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@piticobar', 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800', ARRAY['https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800'], ARRAY['drinks', 'descolado', 'petiscos', 'happy hour'], false, true, 4.4, 345),

('Bar Astor', 'bar-astor', 'bar', 'Elegante bar na Oscar Freire com ampla carta de drinks clássicos e autorais. Referência em coquetelaria.', 'R. Oscar Freire, 163 - Jardins', 'Jardins', -23.562456, -46.672789, '$$$', '18:00', '02:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab'], '@barastor', 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800', ARRAY['https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800'], ARRAY['elegante', 'coquetelaria', 'classico', 'premium'], true, true, 4.6, 678),

('Beco 203', 'beco-203', 'bar', 'Bar intimista no Baixo Augusta com drinks autorais e ambiente underground. Ótima música ao vivo.', 'R. Augusta, 203 - Consolação', 'Consolação', -23.555123, -46.656789, '$$', '20:00', '04:00', ARRAY['qui', 'sex', 'sab'], '@beco203', 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800', ARRAY['https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800'], ARRAY['underground', 'musica ao vivo', 'drinks', 'baixo augusta'], false, true, 4.3, 234),

('Riviera Bar', 'riviera-bar', 'bar', 'Bar clássico de São Paulo com mais de 70 anos. Tradicional ponto de encontro da boemia paulistana.', 'Av. Paulista, 2584 - Bela Vista', 'Consolação', -23.557890, -46.662345, '$$', '11:00', '02:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@rivierabar', 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800', ARRAY['https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800'], ARRAY['tradicional', 'historico', 'boemia', 'paulista'], true, true, 4.5, 456),

-- BALADAS
('D-Edge', 'd-edge', 'balada', 'Club de música eletrônica referência mundial. DJs internacionais e sistema de som impecável. Experiência única.', 'Av. Auro Soares de Moura Andrade, 141 - Barra Funda', 'Barra Funda', -23.527456, -46.665789, '$$$', '23:00', '08:00', ARRAY['sex', 'sab'], '@dedgeclub', 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?w=800', ARRAY['https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?w=800', 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800'], ARRAY['eletronica', 'techno', 'house', 'internacional'], true, true, 4.7, 1234),

('Lions Nightclub', 'lions-nightclub', 'balada', 'Uma das maiores baladas de São Paulo. Múltiplos ambientes, shows internacionais e festas temáticas.', 'R. Henrique Schaumann, 608 - Pinheiros', 'Pinheiros', -23.560123, -46.680456, '$$$', '23:00', '06:00', ARRAY['qui', 'sex', 'sab'], '@lionsnightclub', 'https://images.unsplash.com/photo-1545128485-c400e7702796?w=800', ARRAY['https://images.unsplash.com/photo-1545128485-c400e7702796?w=800'], ARRAY['balada', 'festas', 'shows', 'internacional'], true, true, 4.4, 987),

('Haus', 'haus-club', 'balada', 'Club moderno em Pinheiros com programação eclética. Techno, house e música brasileira. Experiência imersiva.', 'R. Fradique Coutinho, 1097 - Pinheiros', 'Pinheiros', -23.558789, -46.686123, '$$$', '23:30', '07:00', ARRAY['sex', 'sab'], '@hausclub', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800', ARRAY['https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800'], ARRAY['techno', 'house', 'moderno', 'imersivo'], false, true, 4.5, 567),

('Clash Club', 'clash-club', 'balada', 'Referência em rock e música alternativa. Shows de bandas nacionais e internacionais. Ambiente dark.', 'R. Barra Funda, 969 - Barra Funda', 'Barra Funda', -23.525678, -46.668901, '$$', '22:00', '05:00', ARRAY['qui', 'sex', 'sab'], '@clashclub', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', ARRAY['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800'], ARRAY['rock', 'alternativo', 'shows', 'indie'], false, true, 4.3, 432),

-- ROOFTOPS
('Skye Bar', 'skye-bar', 'rooftop', 'Rooftop no Hotel Unique com vista espetacular de São Paulo. Drinks premiados e gastronomia refinada.', 'Av. Brigadeiro Luís Antônio, 4700 - Jardim Paulista', 'Jardins', -23.576789, -46.667890, '$$$$', '12:00', '01:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@skyebar', 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800', ARRAY['https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800'], ARRAY['rooftop', 'vista', 'premium', 'drinks'], true, true, 4.8, 1456),

('Terraço Itália', 'terraco-italia', 'rooftop', 'Restaurante no topo do Edifício Itália com vista 360° de São Paulo. Experiência gastronômica única.', 'Av. Ipiranga, 344 - República', 'República', -23.545678, -46.645123, '$$$$', '12:00', '00:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@terracoitalia', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', ARRAY['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'], ARRAY['rooftop', 'vista panoramica', 'gastronomia', 'icone'], true, true, 4.6, 876),

('SEEN Restaurant & Bar', 'seen-restaurant-bar', 'rooftop', 'Rooftop sofisticado no Hotel Tivoli com piscina e vista para a Paulista. Gastronomia contemporânea.', 'Alameda Santos, 1437 - Cerqueira César', 'Jardins', -23.561234, -46.659876, '$$$$', '12:00', '02:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@seensp', 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800', ARRAY['https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800'], ARRAY['rooftop', 'piscina', 'sofisticado', 'hotel'], true, true, 4.7, 654),

-- PUBS
('O Malley''s', 'omalleys', 'pub', 'Pub irlandês tradicional com cervejas importadas, whisky e música ao vivo. Ambiente acolhedor.', 'Alameda Itu, 1529 - Jardim Paulista', 'Jardins', -23.561890, -46.665432, '$$', '17:00', '02:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab'], '@omalleys', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', ARRAY['https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800'], ARRAY['pub irlandes', 'cerveja', 'whisky', 'musica ao vivo'], false, true, 4.4, 543),

('The Ale House', 'the-ale-house', 'pub', 'Pub britânico com mais de 50 tipos de cervejas artesanais. Fish and chips autêntico.', 'R. Wisard, 502 - Vila Madalena', 'Vila Madalena', -23.555432, -46.688765, '$$', '18:00', '01:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@thealehouse', 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800', ARRAY['https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800'], ARRAY['pub', 'cerveja artesanal', 'britanico', 'fish and chips'], false, true, 4.5, 321),

-- LOUNGES
('Negroni', 'negroni-lounge', 'lounge', 'Lounge sofisticado especializado no drink que dá nome ao bar. Ambiente elegante e reservado.', 'R. Aspicuelta, 534 - Vila Madalena', 'Vila Madalena', -23.557654, -46.687321, '$$$', '19:00', '02:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@negronisp', 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800', ARRAY['https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800'], ARRAY['lounge', 'drinks', 'sofisticado', 'elegante'], false, true, 4.6, 432),

('Fel Wine Bar', 'fel-wine-bar', 'lounge', 'Wine bar com extensa carta de vinhos nacionais e importados. Tapas espanholas e ambiente intimista.', 'R. Bela Cintra, 1541 - Jardins', 'Jardins', -23.560987, -46.665234, '$$$', '18:00', '01:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab'], '@felwinebar', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800', ARRAY['https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800'], ARRAY['wine bar', 'vinhos', 'tapas', 'intimista'], false, true, 4.5, 287),

-- RESTAURANTES COM VIDA NOTURNA
('Mercado Municipal de Pinheiros', 'mercado-pinheiros', 'restaurante', 'Mercado gourmet com bares, restaurantes e produtos artesanais. Ótimo para happy hour.', 'R. Pedro Cristi, 89 - Pinheiros', 'Pinheiros', -23.567890, -46.681234, '$$', '10:00', '22:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@mercadopinheiros', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', ARRAY['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800'], ARRAY['mercado', 'gastronomia', 'happy hour', 'gourmet'], true, true, 4.6, 765),

('A Casa do Porco', 'a-casa-do-porco', 'restaurante', 'Um dos melhores restaurantes do mundo. Especializado em porco com técnicas inovadoras.', 'R. Araújo, 124 - República', 'República', -23.544567, -46.646789, '$$$$', '12:00', '00:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@acasadoporco', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', ARRAY['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'], ARRAY['restaurante', 'melhor do mundo', 'porco', 'gastronomia'], true, true, 4.9, 2345),

('Maní', 'mani-restaurante', 'restaurante', 'Restaurante premiado da chef Helena Rizzo. Cozinha brasileira contemporânea de altíssimo nível.', 'R. Joaquim Antunes, 210 - Pinheiros', 'Pinheiros', -23.566123, -46.681567, '$$$$', '19:30', '23:30', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@maborja', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', ARRAY['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'], ARRAY['fine dining', 'chef premiada', 'brasileiro', 'contemporaneo'], true, true, 4.8, 987),

-- BARES DE BAIRRO
('Bar Brahma', 'bar-brahma', 'bar', 'Tradicional bar paulistano desde 1948. Música ao vivo com samba e MPB. Ícone cultural da cidade.', 'Av. São João, 677 - Centro', 'Centro', -23.543210, -46.642345, '$$', '11:30', '01:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@barbrahma', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', ARRAY['https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800'], ARRAY['tradicional', 'samba', 'mpb', 'icone'], true, true, 4.5, 1234),

('Salve Jorge', 'salve-jorge', 'bar', 'Bar de samba na Vila Madalena com shows toda semana. Feijoada aos sábados e ambiente animado.', 'R. Mourato Coelho, 1112 - Vila Madalena', 'Vila Madalena', -23.556543, -46.684321, '$$', '18:00', '03:00', ARRAY['qui', 'sex', 'sab'], '@salvejorgebar', 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800', ARRAY['https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800'], ARRAY['samba', 'feijoada', 'musica ao vivo', 'animado'], false, true, 4.4, 432),

('Boteco São Bento', 'boteco-sao-bento', 'bar', 'Boteco clássico com ótimo chopp e petiscos tradicionais. Ambiente descontraído e preços justos.', 'R. Padre João Manuel, 858 - Jardins', 'Jardins', -23.565432, -46.668765, '$$', '11:00', '00:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'], '@botecosaobento', 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800', ARRAY['https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800'], ARRAY['boteco', 'chopp', 'petiscos', 'classico'], false, true, 4.3, 567),

-- SHOWS E CASAS DE ESPETÁCULO
('Bourbon Street', 'bourbon-street', 'show', 'Casa de shows de blues, jazz e rock. Referência em São Paulo há mais de 30 anos.', 'R. dos Chanés, 127 - Moema', 'Moema', -23.598765, -46.663210, '$$', '21:00', '03:00', ARRAY['qui', 'sex', 'sab'], '@bourbonstreetsp', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', ARRAY['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800'], ARRAY['blues', 'jazz', 'rock', 'shows'], true, true, 4.6, 876),

('Blue Note São Paulo', 'blue-note-sp', 'show', 'Filial paulistana do lendário club de jazz de Nova York. Shows de jazz de altíssimo nível.', 'Av. Paulista, 2073 - Bela Vista', 'Consolação', -23.556789, -46.658901, '$$$', '20:00', '01:00', ARRAY['qui', 'sex', 'sab'], '@bluenotesp', 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800', ARRAY['https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800'], ARRAY['jazz', 'premium', 'internacional', 'shows'], true, true, 4.7, 654),

('Cine Joia', 'cine-joia', 'show', 'Antiga sala de cinema transformada em casa de shows. Música brasileira independente e alternativa.', 'Praça Carlos Gomes, 82 - Liberdade', 'Liberdade', -23.560123, -46.631456, '$$', '21:00', '05:00', ARRAY['qui', 'sex', 'sab'], '@cinejoiasp', 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800', ARRAY['https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800'], ARRAY['shows', 'independente', 'alternativo', 'brasileiro'], false, true, 4.4, 543),

-- MAIS BARES DIVERSOS
('Empório Alto dos Pinheiros', 'emporio-alto-pinheiros', 'bar', 'Bar de vinhos com carta extensa e petiscos requintados. Ambiente aconchegante e ótimo atendimento.', 'R. Vupabussu, 261 - Alto de Pinheiros', 'Alto de Pinheiros', -23.554321, -46.702345, '$$', '17:00', '00:00', ARRAY['seg', 'ter', 'qua', 'qui', 'sex', 'sab'], '@emporioap', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800', ARRAY['https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800'], ARRAY['vinhos', 'petiscos', 'aconchegante', 'requintado'], false, true, 4.5, 321),

('Mercearia São Pedro', 'mercearia-sao-pedro', 'bar', 'Bar e empório com produtos artesanais. Drinks com ingredientes brasileiros e menu criativo.', 'R. Rodésia, 163 - Vila Madalena', 'Vila Madalena', -23.556789, -46.691234, '$$', '18:00', '01:00', ARRAY['ter', 'qua', 'qui', 'sex', 'sab'], '@merceariasaopedro', 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800', ARRAY['https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800'], ARRAY['emporio', 'artesanal', 'drinks', 'criativo'], false, true, 4.4, 287);

-- Inserindo alguns eventos para os próximos dias
INSERT INTO public.eventos (local_id, nome, descricao, data, hora_inicio, hora_fim, valor, tipo, destaque) VALUES

((SELECT id FROM public.locais WHERE slug = 'd-edge'), 'Techno Night com DJ Boris Brejcha', 'Uma noite épica com um dos maiores nomes do techno mundial.', CURRENT_DATE + INTERVAL '2 days', '23:00', '08:00', 150.00, 'festa', true),

((SELECT id FROM public.locais WHERE slug = 'bar-do-beco'), 'Happy Hour - Chopp em Dobro', 'Toda quinta-feira chopp em dobro até as 20h.', CURRENT_DATE + INTERVAL '1 day', '18:00', '20:00', 0, 'happy_hour', false),

((SELECT id FROM public.locais WHERE slug = 'bourbon-street'), 'Blues Night com Nuno Mindelis', 'Uma noite de blues com um dos maiores guitarristas do Brasil.', CURRENT_DATE + INTERVAL '3 days', '21:00', '02:00', 80.00, 'show', true),

((SELECT id FROM public.locais WHERE slug = 'blue-note-sp'), 'Jazz Session - Quarteto Especial', 'Noite especial de jazz com músicos convidados.', CURRENT_DATE + INTERVAL '4 days', '20:00', '00:00', 120.00, 'show', true),

((SELECT id FROM public.locais WHERE slug = 'lions-nightclub'), 'Festa Tropical', 'Maior festa tropical de São Paulo com DJs nacionais.', CURRENT_DATE + INTERVAL '2 days', '23:00', '06:00', 100.00, 'festa', true),

((SELECT id FROM public.locais WHERE slug = 'salve-jorge'), 'Samba de Raiz', 'Roda de samba com os melhores grupos da cidade.', CURRENT_DATE + INTERVAL '5 days', '19:00', '02:00', 30.00, 'show', false),

((SELECT id FROM public.locais WHERE slug = 'veloso-bar'), 'Noite de Petiscos', 'Petiscos especiais com preços promocionais.', CURRENT_DATE, '18:00', '23:00', 0, 'promocao', false),

((SELECT id FROM public.locais WHERE slug = 'skye-bar'), 'Sunset Sessions', 'DJ sets ao pôr do sol com vista panorâmica.', CURRENT_DATE + INTERVAL '1 day', '17:00', '22:00', 50.00, 'evento_especial', true),

((SELECT id FROM public.locais WHERE slug = 'subastor'), 'Cocktail Masterclass', 'Aprenda a fazer drinks premiados com nossos bartenders.', CURRENT_DATE + INTERVAL '6 days', '19:00', '21:00', 200.00, 'evento_especial', false),

((SELECT id FROM public.locais WHERE slug = 'clash-club'), 'Rock Indie Night', 'As melhores bandas indie de SP em uma noite especial.', CURRENT_DATE + INTERVAL '3 days', '22:00', '05:00', 60.00, 'show', false);
