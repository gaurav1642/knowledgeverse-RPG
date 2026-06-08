import json
import os

os.makedirs('src/data', exist_ok=True)

names = [
    'Ancient Book','Philosopher Scroll','AI Core','Dragon Knowledge Crystal','Wisdom Crown','Quantum Tome',
    'Mystic Ink','Legendary Quill','Timeworn Tome','Astral Lens','Rune Tablet','Echoing Codex','Solar Sapphire',
    'Lunar Compass','Cognitive Mirror','Memory Phial','Oracle Dust','Elemental Chart','Spellstone','Aether Rune'
]
icons = ['📚','📜','🤖','🐉','👑','📖','🪶','✒️','⏳','🔭','🪨','📘','💎','🧭','🪞','🧪','✨','🗺️','🪄','🔮']
rarities = ['Common','Uncommon','Rare','Epic','Legendary','Mythic']
items = []
for i in range(100):
    base = names[i % len(names)]
    rarity = rarities[min(len(rarities)-1, (i*6)//100)]
    items.append({
        'id': f'item-{i+1:03}',
        'name': f'{base} {i+1}',
        'description': f'A {rarity.lower()} piece of lore that grants insight and treasure value.',
        'rarity': rarity,
        'icon': icons[i % len(icons)],
        'value': 10 + i * 5,
    })
with open('src/data/loot-items.json','w',encoding='utf-8') as f:
    json.dump(items,f,indent=2)

categories = ['Scientists','Inventors','Philosophers','Entrepreneurs','Historical Figures']
figures = [
    ('Albert Einstein','Developed the theory of relativity and transformed physics.'),
    ('Nikola Tesla','Pioneered alternating current and visionary electrical inventions.'),
    ('Isaac Newton','Formulated gravity and the laws of motion.'),
    ('Leonardo da Vinci','Renaissance polymath across art, science, and engineering.'),
    ('Alan Turing','Father of computer science and codebreaking genius.'),
    ('Aristotle','Ancient philosopher who shaped logic and natural science.'),
    ('Sun Tzu','Authored The Art of War and strategic mastery.'),
    ('Marie Curie','Pioneered radioactivity research and Nobel laureate.'),
    ('Ada Lovelace','First computer programmer and visionary mathematician.'),
    ('Galileo Galilei','Astronomical pioneer who championed heliocentrism.'),
    ('Mahatma Gandhi','Led nonviolent movement for independence and justice.'),
    ('Nelson Mandela','Freedom leader and symbol of reconciliation.'),
    ('Steve Jobs','Innovator behind modern personal computing and design.'),
    ('Cleopatra','Iconic ruler and master of diplomacy.'),
    ('Socrates','Classical thinker and father of Western philosophy.'),
    ('Thomas Edison','Invented the light bulb and transformed everyday life.'),
    ('Walt Disney','Dreamer who built stories and entertainment worlds.'),
    ('Jane Goodall','Leading primatologist and conservation voice.'),
    ('Alexander Hamilton','Founding father and architect of modern finance.'),
    ('Florence Nightingale','Modern nursing pioneer and healthcare reformer.'),
    ('Charles Darwin','Revolutionized biology with evolution by natural selection.'),
    ('Katherine Johnson','NASA mathematician who guided space missions.'),
    ('Mozart','Musical prodigy who changed classical composition.'),
    ('Amelia Earhart','Aviation pioneer and trailblazing explorer.'),
    ('Rosa Parks','Civil rights icon whose courage ignited change.'),
    ('Benjamin Franklin','Inventor, diplomat, and founding polymath.'),
    ('Wangari Maathai','Environmental activist and Nobel laureate.'),
    ('Marcus Aurelius','Stoic philosopher and Roman emperor.'),
    ('Catherine the Great','Strategic leader and cultural patron.'),
    ('Blaise Pascal','Mathematician, physicist, and philosopher.'),
    ('Grace Hopper','Computer pioneer and admiral of code.'),
    ('Elizabeth I','Queen who shaped an era of exploration and culture.'),
    ('Confucius','Wisdom teacher and moral philosopher.'),
    ('Galileo Galilei','Astronomer who broadened our view of the cosmos.'),
    ('Ada Lovelace','Mathematician who envisioned computing machines.'),
    ('Leonardo da Vinci','Inventor, artist, and curious mind of the Renaissance.'),
    ('Marie Curie','Trailblazing scientist in physics and chemistry.'),
    ('Albert Einstein','Icon of imagination and discovery.'),
    ('Nelson Mandela','Champion of freedom and unity.'),
    ('Isaac Newton','Bringer of gravity and mathematical clarity.'),
    ('Thomas Edison','Practical genius behind modern technology.'),
    ('Rosa Parks','Agent of change and lasting inspiration.'),
    ('Aristotle','Philosopher of reason and classification.'),
]
collectibles=[]
for i,(name,bio) in enumerate(figures[:50]):
    collectibles.append({
      'id': f'card-{i+1:02}',
      'name': name,
      'category': categories[i % len(categories)],
      'biography': bio,
      'achievements': [f'Legacy of {name}', 'Wisdom unlocked'],
      'knowledgeBonus': f'+{5 + (i%5)*2}% learning speed',
      'portrait': '🖼️'
    })
with open('src/data/collectible-cards.json','w',encoding='utf-8') as f:
    json.dump(collectibles,f,indent=2)

pet_names = [
    'Baby Dragon','Owl of Wisdom','AI Companion','Phoenix Scholar','Time Fox',
    'Sparkling Sprite','Celestial Cat','Rune Wolf','Lunar Lynx','Aurora Raven',
    'Gilded Griffin','Mystic Fox','Sage Serpent','Solar Hare','Starlight Pup',
    'Arcane Owl','Ether Fox','Nimbus Cub','Abyssal Hound','Chrono Drake',
    'Lore Sprite','Quantum Koala','Thundershade','Frostbyte','Mirage Moth',
    'Nova Pup','Prism Panda','Rune Stallion','Shadow Koi','Zen Fox'
]
pet_icons = ['🐉','🦉','🤖','🦅','🦊','✨','🌌','🐺','🌙','🪶','🦅','🦊','🐍','🐇','🐕','🦉','🦊','🐈','🐕','🐲','🧚','🐨','⚡','❄️','🦋','🌟','🐼','🐎','🐟','🦊']
rarity_names=['Common','Uncommon','Rare','Epic','Legendary','Mythic']
pets=[]
for i,name in enumerate(pet_names):
    pets.append({
      'id': f'pet-{i+1:02}',
      'name': name,
      'description': f'A {name.lower()} that boosts learning with subtle magical bonuses.',
      'icon': pet_icons[i],
      'rarity': rarity_names[min(i//5,5)],
      'bonus': {
        'xpBoost': 1 + (i%5)*0.5,
        'goldBoost': 1 + (i%5)*0.3,
        'quizAccuracy': 1 + (i%3)*1,
      }
    })
with open('src/data/pets.json','w',encoding='utf-8') as f:
    json.dump(pets,f,indent=2)

themes = [
    'Ancient Library','Space Station Omega','Psychology Lab','AI Research Center','Lost Civilization',
    'Dragon Academy','Quantum Tower','Cyber Temple','Mystic Observatory','Temple of Runes',
    'Time Archive','Nebula Garden','Alchemy Vault','Elder Scholars Retreat','Crystal Cathedral',
    'Solar Shrine','Arcane Archive','Galactic Conservatory','Philosophy Forum','Astral Archives'
]
with open('src/data/dungeon-themes.json','w',encoding='utf-8') as f:
    json.dump([{'id': f'theme-{i+1:02}','name': name,'description': f'A themed adventure in the {name}.','icon':'🏰' if i%2==0 else '🚀'} for i,name in enumerate(themes)],f,indent=2)

quests=[
  {'id':'real-1','title':'Read 10 pages','description':'Read 10 pages of a book or article.', 'xpReward':50,'goldReward':20,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-2','title':'Solve 1 DSA problem','description':'Solve one algorithm or data structure challenge.', 'xpReward':70,'goldReward':25,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-3','title':'Study Python 20 minutes','description':'Spend at least 20 minutes learning Python.', 'xpReward':60,'goldReward':20,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-4','title':'Exercise 15 minutes','description':'Move your body with 15 minutes of exercise.', 'xpReward':40,'goldReward':15,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-5','title':'Learn 5 new words','description':'Memorize five new vocabulary words.', 'xpReward':50,'goldReward':20,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-6','title':'Draft a study plan','description':'Write a learning plan for the next study session.', 'xpReward':35,'goldReward':10,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-7','title':'Practice a skill for 30 min','description':'Spend 30 minutes practicing a real skill.', 'xpReward':80,'goldReward':30,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-8','title':'Review notes','description':'Review your previous notes or flashcards.', 'xpReward':45,'goldReward':15,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-9','title':'Build a mini project','description':'Work on a small personal project.', 'xpReward':90,'goldReward':35,'skillPointReward':2,'completed':False,'createdDate':''},
  {'id':'real-10','title':'Teach someone something','description':'Explain a concept to another person.', 'xpReward':70,'goldReward':25,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-11','title':'Meditate 10 minutes','description':'Clear your mind with a short meditation.', 'xpReward':25,'goldReward':10,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-12','title':'Summarize a lesson','description':'Write a short summary of what you learned today.', 'xpReward':40,'goldReward':15,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-13','title':'Plan tomorrow’s learning','description':'Set goals for your next learning session.', 'xpReward':30,'goldReward':10,'skillPointReward':0,'completed':False,'createdDate':''},
  {'id':'real-14','title':'Interview a mentor','description':'Ask someone for advice about learning or work.', 'xpReward':70,'goldReward':25,'skillPointReward':1,'completed':False,'createdDate':''},
  {'id':'real-15','title':'Practice mindfulness','description':'Take a moment for focused awareness.', 'xpReward':35,'goldReward':10,'skillPointReward':0,'completed':False,'createdDate':''},
]
with open('src/data/real-life-quests.json','w',encoding='utf-8') as f:
    json.dump(quests,f,indent=2)

print('Generated data files')
