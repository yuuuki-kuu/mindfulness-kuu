// モフが しっている いきものの じしょ。1行に1つ。自由に足せます。
// よびかた(いちばん前が表示名) | 英語 | さいしょに変わるところ | おしえてもらうと変わるところ
// カタカナとひらがなは区別しません。漢字は別に書きます(マイクは漢字で返すことがあるため)。
// 使える値: ears round/cat/bunny/floppy/elephant, horns two/unicorn/antlers/antennae, spikes back/all,
//   tail dino/cat/fluffy/fish/curly, wings bird/bat/butterfly, nose trunk/pig/beak, mouth fangs/big,
//   whiskers yes, arms paws/claws/pincers, legs short/long/many, eyes one/three/angry,
//   pattern stripes/spots/stars, mane yes, shell turtle, hat crown/ribbon/wizard,
//   effect fire/sparkle/bubbles/lightning, size small/big, color と accent は #rrggbb
const CREATURES=`
ねこ,猫,ネコちゃん,にゃんこ,にゃんにゃん,cat,kitty | a cat | ears=cat | tail=cat whiskers=yes legs=short color=#ffb765
いぬ,犬,わんわん,わんちゃん,わんこ,dog,puppy | a dog | ears=floppy | tail=fluffy legs=short color=#c98f5a
うさぎ,兎,うさちゃん,うさぎさん,rabbit,bunny | a rabbit | ears=bunny | tail=fluffy legs=short whiskers=yes
ぞう,象,ぞうさん,elephant | an elephant | nose=trunk | ears=elephant legs=short color=#b9c4dc size=big
ライオン,獅子,lion | a lion | mane=yes accent=#c9691f | color=#f7c25c tail=cat mouth=fangs ears=round
とら,虎,寅,たいがー,tiger | a tiger | pattern=stripes accent=#4a2a1a | color=#ff9f3f ears=round tail=cat mouth=fangs
くま,熊,くまさん,bear | a bear | ears=round | color=#a9744a arms=claws legs=short size=big
しろくま,白熊,シロクマ,ほっきょくぐま,polar bear | a polar bear | ears=round | arms=claws legs=short size=big
パンダ,panda | a panda | ears=round | pattern=spots accent=#3a3a44 arms=paws legs=short
コアラ,koala | a koala | ears=round | color=#b4bcc8 arms=claws
きりん,麒麟,キリンさん,giraffe | a giraffe | legs=long | pattern=spots accent=#a8652c color=#ffd873 horns=antennae ears=cat tail=cat
しまうま,縞馬,zebra | a zebra | pattern=stripes accent=#33303a | mane=yes legs=long ears=cat tail=cat
うま,馬,おうまさん,ぽにー,horse,pony | a horse | mane=yes accent=#6b3d22 | legs=long tail=fluffy ears=cat color=#c98f5a
うし,牛,うしさん,もーもー,cow | a cow | pattern=spots accent=#3a3a44 | horns=two legs=short tail=cat nose=pig
ぶた,豚,ぶたさん,こぶた,pig | a pig | nose=pig | color=#ffb6c4 tail=curly ears=cat legs=short
ひつじ,羊,ひつじさん,sheep | a sheep | horns=two accent=#a08468 | legs=short ears=floppy tail=fluffy
やぎ,山羊,goat | a goat | horns=two accent=#8d8078 | legs=short ears=floppy tail=curly
さる,猿,おさるさん,もんきー,monkey | a monkey | ears=round | tail=cat color=#b57b4c arms=paws legs=short
ゴリラ,gorilla | a gorilla | arms=paws color=#4b4b57 | eyes=angry size=big legs=short mouth=big
きつね,狐,きつねさん,fox | a fox | ears=cat color=#ff9a4d | tail=fluffy whiskers=yes legs=short
たぬき,狸,raccoon | a raccoon dog | tail=fluffy | ears=round color=#a98463 pattern=stripes accent=#4d3a30
あらいぐま,アライグマ | a raccoon | tail=fluffy | ears=round color=#a9a5a8 pattern=stripes accent=#4d4650
レッサーパンダ,red panda | a red panda | tail=fluffy color=#d9692f | ears=round pattern=stripes accent=#fff0dc
おおかみ,狼,wolf | a wolf | ears=cat mouth=fangs | tail=fluffy color=#9aa3b5 legs=short eyes=angry
りす,栗鼠,squirrel | a squirrel | tail=fluffy | ears=cat color=#c97f4a arms=paws size=small
ハムスター,ハムちゃん,hamster | a hamster | ears=round size=small | color=#ffcf94 arms=paws whiskers=yes
ねずみ,鼠,mouse,rat | a mouse | ears=round | tail=cat whiskers=yes size=small color=#c0c3cf
モルモット,guinea pig | a guinea pig | pattern=spots accent=#b0703f | ears=round legs=short size=small
はりねずみ,ハリネズミ,hedgehog | a hedgehog | spikes=all accent=#8a6248 | ears=round size=small legs=short
やまあらし,porcupine | a porcupine | spikes=all accent=#5d4a44 | color=#a08a7c legs=short
しか,鹿,しかさん,deer | a deer | horns=antlers accent=#8a5a33 | ears=cat pattern=spots color=#d2935c legs=long
となかい,トナカイさん,reindeer | a reindeer | horns=antlers accent=#8a5a33 | color=#b98256 ears=cat legs=long
かば,河馬,hippo | a hippo | mouth=big | color=#b9a5c6 legs=short ears=round size=big
さい,犀,rhino | a rhino | horns=unicorn accent=#e8e2d8 | color=#a9adb9 legs=short ears=cat size=big
らくだ,camel | a camel | legs=long color=#dcb27a | tail=cat ears=round
アルパカ,alpaca | an alpaca | legs=long | ears=cat tail=fluffy
カンガルー,kangaroo | a kangaroo | tail=dino | ears=bunny color=#c98f5f arms=paws legs=long
なまけもの,sloth | a sloth | arms=claws | color=#b39a80 
ありくい,anteater | an anteater | nose=trunk | tail=fluffy arms=claws color=#8d8794
ひょう,豹,ちーたー,じゃがー,leopard,cheetah | a cheetah | pattern=spots accent=#5b3a22 | color=#ffc861 ears=round tail=cat mouth=fangs legs=long
こうもり,蝙蝠,bat | a bat | wings=bat accent=#5b4a78 | ears=cat color=#6b5a86 mouth=fangs
もぐら,mole | a mole | arms=claws | color=#7d6a62 size=small nose=pig
かわうそ,otter | an otter | whiskers=yes | color=#a37a58 tail=dino arms=paws ears=round
ビーバー,beaver | a beaver | mouth=fangs | color=#a06f45 tail=dino arms=paws
カピバラ,capybara | a capybara | color=#b98a5c | ears=round legs=short nose=pig
あざらし,ごまちゃん,seal | a seal | whiskers=yes | tail=fish pattern=spots accent=#a9b0bd
あしか,オットセイ,sea lion | a sea lion | whiskers=yes | tail=fish color=#7f7a86
せいうち,walrus | a walrus | mouth=fangs | whiskers=yes tail=fish color=#b48a78 size=big
とり,鳥,とりさん,ことり,小鳥,bird | a bird | wings=bird accent=#66b8ff | nose=beak tail=fluffy legs=short color=#a9dcff
にわとり,鶏,こけこっこー,chicken | a chicken | nose=beak | wings=bird accent=#fff3e0 legs=short tail=fluffy
ひよこ,ひよこさん,chick | a chick | color=#ffe25c | nose=beak wings=bird accent=#ffc933 size=small legs=short
あひる,がちょう,かも,鴨,duck | a duck | nose=beak | wings=bird accent=#fff0b8 legs=short
はくちょう,白鳥,つる,鶴,swan | a swan | wings=bird accent=#f0ecff | nose=beak legs=long
ペンギン,penguin | a penguin | nose=beak | color=#5a6684 legs=short wings=bird accent=#39435e
ふくろう,みみずく,梟,owl | an owl | nose=beak | ears=cat wings=bird accent=#8a6248 color=#c8a27c
わし,鷲,たか,鷹,eagle,hawk | an eagle | wings=bird accent=#6b4a30 | nose=beak eyes=angry arms=claws color=#b98a5c
からす,烏,crow | a crow | wings=bird accent=#2f2b3d color=#4a4560 | nose=beak legs=short
インコ,おうむ,ぱろっと,parrot | a parrot | wings=bird accent=#ffcc33 | nose=beak color=#7ed957 tail=fluffy
くじゃく,孔雀,peacock | a peacock | tail=fluffy color=#4fb0c6 | nose=beak wings=bird accent=#4fcf9a hat=crown
フラミンゴ,flamingo | a flamingo | color=#ff9fb8 | legs=long nose=beak wings=bird accent=#ff6f96
だちょう,ostrich | an ostrich | legs=long | nose=beak wings=bird accent=#4a4552
さかな,魚,おさかな,おさかなさん,きんぎょ,金魚,fish,goldfish | a fish | tail=fish | color=#ff8f5c effect=bubbles
くまのみ,ニモ,clownfish | a clownfish | tail=fish color=#ff8a3c | pattern=stripes accent=#fff4e8 effect=bubbles
さめ,鮫,じょーず,shark | a shark | mouth=fangs | tail=fish color=#8fa6bf eyes=angry effect=bubbles size=big
くじら,鯨,whale | a whale | tail=fish size=big | color=#6f9fd8 mouth=big effect=bubbles
いるか,海豚,dolphin | a dolphin | tail=fish | color=#8cc4ee nose=beak effect=bubbles
しゃち,orca | an orca | tail=fish | color=#4a4c60 pattern=spots accent=#f4f4ff mouth=fangs effect=bubbles
たこ,蛸,たこさん,octopus | an octopus | legs=many | color=#ff7f7a effect=bubbles
いか,烏賊,いかさん,squid | a squid | legs=many | effect=bubbles hat=wizard
くらげ,海月,jellyfish | a jellyfish | legs=many | color=#c9d6ff effect=bubbles
かに,蟹,かにさん,crab | a crab | arms=pincers accent=#e2453c | legs=many color=#ff7a66 effect=bubbles
えび,海老,ざりがに,ロブスター,shrimp,lobster | a lobster | arms=pincers accent=#d9402f | horns=antennae legs=many color=#ff8a70 tail=fish
ふぐ,はりせんぼん,pufferfish | a pufferfish | spikes=all accent=#d9b45a | tail=fish color=#ffe9a8 effect=bubbles
ひとで,starfish | a starfish | pattern=stars accent=#ffd84d | color=#ff9a6a effect=bubbles
かめ,亀,かめさん,turtle,tortoise | a turtle | shell=turtle accent=#5fae62 | legs=short color=#b9e08a tail=curly
かえる,蛙,かえるさん,けろけろ,frog | a frog | mouth=big color=#8fdc6a | legs=long effect=bubbles
へび,蛇,へびさん,snake | a snake | tail=dino | mouth=fangs color=#8fd06a pattern=stripes accent=#4f8f3c
とかげ,やもり,lizard | a lizard | tail=dino | color=#8ccf7a arms=claws legs=short
カメレオン,chameleon | a chameleon | tail=curly color=#7edb7a | pattern=stripes accent=#ffb13c legs=short
わに,鰐,わにさん,crocodile,alligator | a crocodile | mouth=fangs | tail=dino color=#7fae62 spikes=back accent=#567f3f legs=short
ウーパールーパー,axolotl | an axolotl | mane=yes accent=#ff7fa3 | color=#ffd3dd tail=fish legs=short
ちょうちょ,ちょうちょう,ちょうちょさん,蝶,蝶々,あげは,butterfly | a butterfly | wings=butterfly accent=#66b8ff | horns=antennae effect=sparkle
とんぼ,dragonfly | a dragonfly | wings=butterfly accent=#bfe8ff | tail=cat color=#ff7a5c legs=many
はち,蜂,みつばち,はちさん,bee | a bee | pattern=stripes accent=#4a3420 color=#ffd84d | wings=butterfly horns=antennae
あり,蟻,ありさん,ant | an ant | horns=antennae accent=#3a2f3a | legs=many color=#5a4a52 size=small
かぶとむし,カブト虫,甲虫,beetle | a rhinoceros beetle | horns=unicorn accent=#5a2f1c | color=#8a5030 legs=many wings=butterfly
くわがた,クワガタ虫,stag beetle | a stag beetle | horns=two accent=#2f2430 | color=#5a4048 legs=many
てんとうむし,てんとう虫,ladybug | a ladybug | pattern=spots accent=#2f2430 color=#ff5c4d | horns=antennae legs=many
ばった,飛蝗,grasshopper | a grasshopper | legs=long color=#8fdc5a | horns=antennae wings=butterfly
かまきり,蟷螂,mantis | a mantis | arms=claws accent=#d8f59a | color=#8fdc5a horns=antennae legs=long eyes=angry
せみ,蝉,cicada | a cicada | wings=butterfly accent=#d9f0e0 | color=#9a7a58 legs=many
くも,蜘蛛,すぱいだー,spider | a spider | legs=many | color=#6a5a7c eyes=three mouth=fangs
いもむし,あおむし,芋虫,青虫,はらぺこあおむし,caterpillar | a caterpillar | color=#9be05a | legs=many horns=antennae pattern=stripes accent=#4fa03c
みみず,worm | a worm | tail=cat color=#ffb0a8 | size=small
かたつむり,でんでんむし,snail | a snail | shell=turtle accent=#d9a05a | horns=antennae color=#ffe6bf size=small
さそり,蠍,scorpion | a scorpion | arms=pincers accent=#b5532c | tail=curly legs=many color=#d98a4a
だんごむし,ダンゴ虫 | a pill bug | shell=turtle accent=#6b6f80 | legs=many horns=antennae color=#a4a8b8 size=small
きょうりゅう,恐竜,dinosaur | a dinosaur | tail=dino | color=#8fd06a mouth=fangs arms=claws legs=short spikes=back accent=#ff8a5c
ティラノサウルス,てぃらのざうるす,てぃらの,t rex,trex | a T. rex | mouth=fangs | tail=dino arms=claws color=#b0854f legs=short size=big eyes=angry
トリケラトプス,とりけら,triceratops | a triceratops | horns=two accent=#fff0d0 | mane=yes tail=dino legs=short color=#8fb8a0
ステゴサウルス,すてご,stegosaurus | a stegosaurus | spikes=back accent=#ff8a4d | tail=dino legs=short color=#9cc46a
プテラノドン,ぷてら,pteranodon | a pteranodon | wings=bat accent=#c98a5a | nose=beak color=#d9a878 arms=claws
ブラキオサウルス,ぶらきお,brachiosaurus | a brachiosaurus | size=big legs=long | tail=dino color=#8fc4b4
スピノサウルス,すぴの,spinosaurus | a spinosaurus | spikes=back accent=#e2654d | mouth=fangs tail=dino color=#8a9a6a arms=claws
アンキロサウルス,あんきろ | an ankylosaurus | shell=turtle accent=#8a6a4a | spikes=all tail=dino legs=short color=#c4a274
ゴジラ,godzilla | Godzilla | spikes=back accent=#5fc4d6 | tail=dino color=#7f8f86 mouth=fangs arms=claws legs=short size=big effect=fire
ガメラ,gamera | Gamera | shell=turtle accent=#5a7a4a | mouth=fangs color=#93a878 arms=claws effect=fire size=big
キングギドラ,ぎどら | King Ghidorah | wings=bat accent=#ffcc33 | color=#ffd45c mouth=fangs horns=two effect=lightning
モスラ,mothra | Mothra | wings=butterfly accent=#ff9a3c | horns=antennae legs=many effect=sparkle
かいじゅう,怪獣,もんすたー,おばけかいじゅう,monster,kaiju | a monster | spikes=back accent=#ff8a4d | tail=dino mouth=fangs horns=two eyes=three color=#9a7fe0 arms=claws
ドラゴン,りゅう,龍,竜,dragon | a dragon | wings=bat accent=#ff8a4d | effect=fire tail=dino horns=two mouth=fangs color=#7ccf7a
ユニコーン,一角獣,unicorn | a unicorn | horns=unicorn accent=#ffb3e0 | mane=yes tail=fluffy legs=long effect=sparkle
ペガサス,pegasus | a pegasus | wings=bird accent=#dfe8ff | mane=yes tail=fluffy legs=long
おに,鬼,おにさん,ogre,oni | an oni | horns=two accent=#ffd84d | color=#ff6a5c mouth=fangs eyes=angry pattern=stripes
あおおに,青鬼 | a blue oni | horns=two accent=#ffd84d | color=#6aa5ff mouth=fangs eyes=angry
おばけ,お化け,ゆうれい,幽霊,ghost | a ghost | tail=curly | mouth=big arms=paws
ひとつめこぞう,一つ目小僧,cyclops | a one-eyed monster | eyes=one | mouth=big legs=short
かっぱ,河童 | a kappa | nose=beak color=#8fd68a | shell=turtle accent=#5fae62 arms=paws effect=bubbles
てんぐ,天狗 | a tengu | nose=trunk color=#ff7a66 | wings=bird accent=#4a4552 eyes=angry
ドラキュラ,吸血鬼,vampire | a vampire | mouth=fangs | wings=bat accent=#5b3a68 color=#d9d0f0
あくま,悪魔,でびる,devil | a little devil | horns=two accent=#8a2a5c | wings=bat tail=cat color=#a07fd9 mouth=fangs
てんし,天使,えんじぇる,angel | an angel | wings=bird accent=#fff3c4 | effect=sparkle
ようせい,妖精,ふぇありー,fairy | a fairy | wings=butterfly accent=#ffb3e0 | effect=sparkle hat=ribbon size=small
まじょ,魔女,まほうつかい,魔法使い,witch,wizard | a wizard | hat=wizard | effect=sparkle color=#d6c2ff
おひめさま,お姫様,ひめ,ぷりんせす,princess | a princess | hat=crown | effect=sparkle color=#ffd6e8
おうさま,王様,おうじさま,王子様,king,prince | a king | hat=crown | mane=yes accent=#e2453c size=big
にんぎょ,人魚,まーめいど,mermaid | a mermaid | tail=fish | color=#a8f0dc effect=bubbles hat=ribbon
うちゅうじん,宇宙人,えいりあん,alien | an alien | eyes=three color=#9fe870 | horns=antennae legs=many effect=sparkle
ロボット,robot | a robot | horns=antennae accent=#ff5c4d | color=#b8c4d4 arms=pincers legs=short effect=lightning
ゆきだるま,雪だるま,snowman | a snowman | hat=wizard | arms=paws effect=sparkle nose=beak
サンタ,サンタさん,サンタクロース,santa | Santa | mane=yes accent=#fff6f0 color=#ff5c5c | hat=wizard legs=short effect=sparkle
ピカチュウ,pikachu | Pikachu | color=#ffe03c | ears=bunny effect=lightning tail=cat legs=short arms=paws
トトロ,となりのととろ,totoro | Totoro | ears=cat | color=#9a9aa8 whiskers=yes arms=claws size=big tail=fluffy
ドラエモン,doraemon | Doraemon | color=#5ab4f5 | whiskers=yes arms=paws legs=short mouth=big
スティッチ,stitch | Stitch | ears=bunny color=#6a9af0 | arms=claws mouth=big legs=short
ひこうき,飛行機,airplane,plane | an airplane | wings=bird accent=#d9e4f2 | nose=beak size=big color=#f0f6ff
ヘリコプター,helicopter | a helicopter | wings=butterfly accent=#d9e4f2 | tail=fish color=#ffb84d
ロケット,rocket | a rocket | effect=fire | hat=wizard color=#e8ecf8 tail=fish
しんかんせん,新幹線,はやぶさ,bullet train | a bullet train | nose=beak color=#5fd0b8 | pattern=stripes accent=#ff7fb0 legs=many
でんしゃ,電車,きしゃ,汽車,機関車,train | a train | legs=many color=#8fd06a | mouth=big horns=antennae
くるま,車,じどうしゃ,自動車,ばす,car,bus | a car | legs=many color=#ff7a66 | mouth=big eyes=three
しょうぼうしゃ,消防車,fire truck | a fire truck | color=#ff4a3c | legs=many effect=bubbles
パトカー,police car | a police car | pattern=stripes accent=#33303a | legs=many effect=lightning
ふね,船,せんすいかん,潜水艦,ship,submarine | a submarine | effect=bubbles | color=#ffd84d eyes=one tail=fish
たいよう,太陽,おひさま,sun | the sun | mane=yes accent=#ffb02e color=#ffd84d | effect=fire size=big
つき,月,おつきさま,moon | the moon | color=#ffeeb0 | effect=sparkle pattern=spots accent=#e0c878
ほし,星,おほしさま,star | a star | pattern=stars accent=#ffd84d | effect=sparkle color=#fff3b0
もくもくぐも,雲,もくもく,cloud | a cloud | mane=yes accent=#ffffff size=big | effect=bubbles
かぼちゃ,南瓜,pumpkin | a pumpkin | color=#ff9a3c | pattern=stripes accent=#c96a1f mouth=fangs
サボテン,cactus | a cactus | spikes=all accent=#f4f0c0 color=#7ccf7a | hat=ribbon arms=paws
いちご,苺,strawberry | a strawberry | color=#ff5c6a pattern=spots accent=#ffe08a | hat=ribbon
すいか,西瓜,watermelon | a watermelon | color=#7ccf6a pattern=stripes accent=#2f7a3c | mouth=big
たんぽぽ,わたげ,dandelion | a dandelion | mane=yes accent=#ffe03c | legs=long
おはな,お花,ひまわり,向日葵,flower,sunflower | a flower | mane=yes accent=#ffc933 | color=#b97a45 legs=long effect=sparkle
`;

// からだの ことば。 "よびかた | へんか"。 "ears" だけなら、いまの いきものに あう 耳になります。
const PART_WORDS=`
みみ,耳,お耳,おみみ,ears,ear | ears
つの,角,ツノ,horns,horn | horns
しょっかく,触角 | horns=antennae
とげとげ,とげ,トゲ,棘,いがいが,せびれ,背びれ,背鰭,ぎざぎざ,spikes,spiky,spike | spikes
しっぽ,尻尾,おしっぽ,尾っぽ,tail | tail
ひれ,おびれ,鰭,尾びれ,fin | tail=fish
はね,羽,羽根,つばさ,翼,wings,wing | wings
はな,鼻,お鼻,おはなが,お鼻が,nose | nose
くちばし,嘴,beak | nose=beak
きば,牙,歯,するどいは,ぎざぎざのは,おくちに,fangs,teeth | mouth=fangs
くち,口,おくち,お口,mouth | mouth=big
ひげ,おひげ,髭,ヒゲ,whiskers | whiskers=yes
おてて,うで,腕,手,arms,arm,hands,hand | arms
つめ,爪,claws | arms=claws
はさみ,ハサミ,pincers | arms=pincers
あし,足,脚,あんよ,おあし,legs,leg,feet | legs
おめめ,めだま,目玉,目,お目目,eyes,eye | eyes
ひとつめ,一つ目,1つ目,one eye | eyes=one
みっつめ,三つ目,3つ目,three eyes | eyes=three
つりめ,おこってる,おこった,怒って,angry | eyes=angry
もよう,模様,がら,柄 | pattern
しましま,しま,縞,縞々,縞模様,stripes,striped | pattern=stripes
みずたま,水玉,てんてん,点々,ぶち,はんてん,ぽつぽつ,spots,dots | pattern=spots
ほしのもよう,星の模様,ほしがら | pattern=stars
たてがみ,鬣,かみのけ,髪の毛,髪,えりまき,mane,hair | mane=yes
こうら,甲羅,から,殻,shell | shell=turtle
おうかん,王冠,かんむり,冠,crown | hat=crown
りぼん,ribbon,bow | hat=ribbon
ぼうし,帽子,お帽子,hat | hat
ほのお,炎,火,ひをふく,ひをはく,もえ,燃え,fire,flames | effect=fire
きらきら,ぴかぴか,ひかる,光る,ひかって,光って,sparkles,sparkle,shiny | effect=sparkle
あわ,泡,ぶくぶく,しゃぼんだま,シャボン玉,みず,水,bubbles,water | effect=bubbles
かみなり,雷,でんき,電気,びりびり,びーむ,ビーム,lightning | effect=lightning
`;

const COLOR_WORDS=`
あか,赤,まっか,真っ赤,れっど,red | #ff6257
あお,青,まっさお,真っ青,ぶるー,blue | #5aa2ff
みずいろ,水色,そらいろ,空色,light blue | #9adfff
みどり,緑,ぐりーん,green | #7ccf6a
きみどり,黄緑 | #b6e65a
きいろ,黄色,黄,いえろー,yellow | #ffdf4a
おれんじ,だいだい,橙,orange | #ff9d42
ぴんく,ももいろ,桃色,pink | #ffa3c4
むらさき,紫,ぱーぷる,purple | #a982ec
ちゃいろ,茶色,茶,ぶらうん,brown | #b07c50
くろ,黒,まっくろ,真っ黒,ぶらっく,black | #4b4757
はいいろ,灰色,ぐれー,ねずみいろ,ねずみ色,gray,grey | #a3a8b4
しろ,白,まっしろ,真っ白,ほわいと,white | #ffffff
きんいろ,金色,ごーるど,gold | #ffcf3a
ぎんいろ,銀色,しるばー,silver | #cfd6e2
`;
