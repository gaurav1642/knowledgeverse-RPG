import { writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const CATEGORIES = {
  Psychology: [
    ['Cognitive Dissonance', 'Leon Festinger proposed that holding conflicting beliefs causes mental discomfort, motivating people to change attitudes or behaviors to restore consistency.', 'Who proposed cognitive dissonance theory?', ['Skinner', 'Festinger', 'Pavlov', 'Jung'], 1],
    ['Maslow\'s Hierarchy', 'Abraham Maslow\'s hierarchy ranks needs from physiological and safety needs up through belonging, esteem, and self-actualization at the peak.', 'What is the highest level in Maslow\'s hierarchy?', ['Safety', 'Esteem', 'Self-actualization', 'Belonging'], 2],
    ['Classical Conditioning', 'Ivan Pavlov demonstrated that dogs could learn to associate a neutral stimulus with food, causing them to salivate at the bell alone.', 'Classical conditioning was discovered by:', ['Watson', 'Pavlov', 'Bandura', 'Freud'], 1],
    ['Operant Conditioning', 'B.F. Skinner showed that behavior is shaped by consequences: reinforcement increases behavior while punishment decreases it.', 'Operant conditioning focuses on:', ['Unconscious drives', 'Behavior and consequences', 'Childhood memories', 'Dream analysis'], 1],
    ['The Stroop Effect', 'Naming ink colors is slower when the word spells a different color (e.g., "RED" printed in blue ink), revealing automatic reading interference.', 'The Stroop Effect demonstrates interference in:', ['Memory', 'Attention and processing', 'Motor skills', 'Hearing'], 1],
    ['Confirmation Bias', 'People tend to seek, interpret, and remember information that confirms their existing beliefs while discounting contradictory evidence.', 'Confirmation bias causes people to favor:', ['Random data', 'Information confirming beliefs', 'Expert opinions only', 'Recent news'], 1],
    ['Dunning-Kruger Effect', 'Less skilled individuals often overestimate their ability, while highly skilled people may underestimate theirs relative to others.', 'The Dunning-Kruger effect involves:', ['Memory loss', 'Miscalibrated self-assessment', 'Sleep deprivation', 'Social anxiety'], 1],
    ['Stanford Prison Experiment', 'Philip Zimbardo\'s 1971 study showed how ordinary students assigned guard roles became abusive, illustrating situational power on behavior.', 'The Stanford Prison Experiment was led by:', ['Milgram', 'Zimbardo', 'Asch', 'Bandura'], 1],
    ['Milgram Obedience Study', 'Stanley Milgram found that 65% of participants delivered what they believed were maximum shocks when instructed by an authority figure.', 'Milgram\'s study examined obedience to:', ['Peers', 'Authority figures', 'Media', 'Family'], 1],
    ['Attachment Theory', 'John Bowlby proposed that early bonds with caregivers form internal working models that influence relationships throughout life.', 'Attachment theory was developed by:', ['Erikson', 'Bowlby', 'Piaget', 'Vygotsky'], 1],
    ['Piaget\'s Stages', 'Jean Piaget described four cognitive development stages: sensorimotor, preoperational, concrete operational, and formal operational.', 'Piaget\'s final cognitive stage is:', ['Preoperational', 'Sensorimotor', 'Formal operational', 'Concrete operational'], 2],
    ['Working Memory', 'Alan Baddeley\'s model includes the phonological loop, visuospatial sketchpad, and central executive for temporary information processing.', 'Working memory temporarily holds information for:', ['Long-term storage', 'Active processing', 'Motor reflexes', 'Sleep consolidation'], 1],
    ['Hippocampus Role', 'The hippocampus is critical for forming new declarative memories; damage can cause anterograde amnesia as seen in patient H.M.', 'The hippocampus is essential for:', ['Forming new memories', 'Balance', 'Vision', 'Hearing'], 0],
    ['Fight or Flight', 'The sympathetic nervous system triggers rapid physiological changes—increased heart rate, dilated pupils—to prepare for threat response.', 'Fight-or-flight is mediated by the:', ['Parasympathetic system', 'Sympathetic nervous system', 'Digestive system', 'Lymphatic system'], 1],
    ['Growth Mindset', 'Carol Dweck\'s research shows believing abilities can develop through effort leads to greater resilience and achievement than fixed-mindset beliefs.', 'Growth mindset was researched by:', ['Dweck', 'Freud', 'Jung', 'Rogers'], 0],
    ['Fundamental Attribution Error', 'Observers overemphasize personality and underemphasize situational factors when explaining others\' behavior.', 'Fundamental attribution error overweights:', ['Situational factors', 'Dispositional traits', 'Random chance', 'Weather'], 1],
    ['Halo Effect', 'A positive impression in one area (e.g., attractiveness) biases overall evaluation, making people rate unrelated traits more favorably.', 'The halo effect causes:', ['Accurate judgments', 'Biased overall impressions', 'Memory loss', 'Better focus'], 1],
    ['Bystander Effect', 'The presence of others reduces individual likelihood of helping in emergencies, partly due to diffusion of responsibility.', 'More bystanders typically means:', ['More help offered', 'Less individual help', 'Faster response', 'Better communication'], 1],
    ['Placebo Effect', 'Expecting treatment to work can produce real physiological and psychological improvements even with inactive substances.', 'The placebo effect involves:', ['Fake treatments producing real effects', 'Drug resistance', 'Genetic mutation', 'Sleep paralysis'], 0],
    ['Flow State', 'Mihaly Csikszentmihalyi described flow as complete absorption in an activity with balanced challenge and skill, losing self-consciousness.', 'Flow state was described by:', ['Csikszentmihalyi', 'Freud', 'Skinner', 'Watson'], 0],
    ['Amygdala and Fear', 'The amygdala rapidly processes threatening stimuli and can trigger fear responses before conscious awareness of danger.', 'The amygdala is key for processing:', ['Fear and threat', 'Color vision', 'Balance', 'Language grammar'], 0],
    ['Neuroplasticity', 'The brain can reorganize neural pathways throughout life in response to learning, experience, and injury recovery.', 'Neuroplasticity means the brain can:', ['Only develop in childhood', 'Reorganize throughout life', 'Never recover from injury', 'Stop learning at 25'], 1],
    ['Implicit Memory', 'Procedural skills like riding a bike rely on implicit memory systems that operate without conscious recollection.', 'Riding a bike uses primarily:', ['Explicit memory', 'Implicit/procedural memory', 'Sensory memory only', 'No memory'], 1],
    ['Social Learning Theory', 'Albert Bandura showed children learn aggression by observing models, emphasizing observation, imitation, and reinforcement.', 'Social learning theory was proposed by:', ['Bandura', 'Pavlov', 'Watson', 'James'], 0],
    ['Self-Serving Bias', 'People attribute successes to internal factors and failures to external circumstances to protect self-esteem.', 'Self-serving bias attributes success to:', ['Luck', 'Internal qualities', 'Others\' mistakes', 'Random events'], 1],
    ['Availability Heuristic', 'Judgments rely on how easily examples come to mind; vivid recent events feel more probable than statistics suggest.', 'Availability heuristic uses:', ['Ease of recall', 'Complex math', 'Expert panels', 'DNA testing'], 0],
    ['Learned Helplessness', 'Martin Seligman found repeated uncontrollable negative events can lead to passive acceptance and reduced attempts to escape.', 'Learned helplessness was discovered by:', ['Seligman', 'Freud', 'Rogers', 'Maslow'], 0],
    ['Mirror Neurons', 'Neurons in premotor cortex fire both when performing an action and when observing others perform it, supporting empathy and imitation.', 'Mirror neurons activate during:', ['Sleep only', 'Action and observation', 'Digestion', 'Hearing music only'], 1],
    ['REM Sleep', 'Rapid Eye Movement sleep features vivid dreams, muscle atonia, and is linked to memory consolidation and emotional processing.', 'Most vivid dreaming occurs during:', ['Deep slow-wave sleep', 'REM sleep', 'Light N1 sleep', 'Wakefulness'], 1],
    ['Schema Theory', 'Mental frameworks organize knowledge and expectations; schemas guide perception but can cause stereotyping and memory distortion.', 'Schemas are mental frameworks for:', ['Organizing knowledge', 'Muscle movement', 'Digestion', 'Blood circulation'], 0],
    ['Recency Effect', 'In free recall, items at the end of a list are remembered better due to still being in short-term memory.', 'The recency effect improves recall of:', ['First items', 'Last items', 'Middle items only', 'Unrelated words'], 1],
    ['Primacy Effect', 'First items in a list are recalled better, often because they receive more rehearsal and enter long-term memory.', 'The primacy effect favors recall of:', ['First items', 'Last items', 'Random items', 'None'], 0],
    ['Cognitive Behavioral Therapy', 'CBT targets maladaptive thought patterns and behaviors through structured techniques, with strong evidence for anxiety and depression.', 'CBT primarily targets:', ['Thoughts and behaviors', 'Only childhood trauma', 'Genetics only', 'Diet alone'], 0],
    ['Emotional Intelligence', 'Daniel Goleman popularized EQ: recognizing, understanding, and managing emotions in self and others for better relationships and decisions.', 'Emotional intelligence includes managing:', ['Only others\' emotions', 'Self and others\' emotions', 'Only IQ scores', 'Physical fitness'], 1],
    ['Habit Formation', 'Research suggests habits form through cue-routine-reward loops and can take weeks of repetition to become automatic.', 'Habits form through:', ['Single exposure', 'Repeated cue-routine-reward loops', 'Genetics only', 'Random chance'], 1],
    ['Optical Illusions', 'Visual illusions reveal that perception is constructive—the brain interprets sensory input using assumptions that can be fooled.', 'Optical illusions show perception is:', ['A perfect camera', 'Constructive and interpretive', 'Unchangeable', 'Identical for everyone'], 1],
    ['Theory of Mind', 'The ability to attribute mental states to others develops around age 4-5 and is essential for social interaction and empathy.', 'Theory of mind develops around age:', ['1', '4-5', '12', '18'], 1],
    ['Subliminal Perception', 'Stimuli below conscious awareness can influence preferences and judgments, though effects are typically small and context-dependent.', 'Subliminal stimuli are below:', ['Conscious awareness', 'Hearing range', 'Touch sensitivity', 'Taste buds'], 0],
    ['Positive Psychology', 'Founded by Seligman, this field studies strengths, well-being, and flourishing rather than focusing solely on pathology.', 'Positive psychology was championed by:', ['Seligman', 'Freud', 'Skinner', 'Watson'], 0],
    ['Gestalt Principles', 'Gestalt psychology explains how we perceive wholes: proximity, similarity, closure, and continuity organize visual scenes.', 'Gestalt psychology studies:', ['Perception of wholes', 'Individual neurons', 'Digestive enzymes', 'Planetary motion'], 0],
    ['Sleep Deprivation Effects', 'Missing sleep impairs attention, working memory, emotional regulation, and immune function; chronic deprivation increases health risks.', 'Sleep deprivation impairs:', ['Only physical strength', 'Cognition and emotion', 'Hair color', 'Bone density only'], 1],
    ['Trauma and PTSD', 'Post-traumatic stress can cause intrusive memories, hypervigilance, and avoidance after experiencing or witnessing traumatic events.', 'PTSD can follow:', ['Only physical illness', 'Traumatic experiences', 'Happy events', 'Routine work'], 1],
    ['Intrinsic Motivation', 'Doing activities for inherent satisfaction outperforms external rewards for creativity and long-term engagement in many tasks.', 'Intrinsic motivation comes from:', ['External prizes', 'Inherent satisfaction', 'Fear of punishment', 'Social pressure only'], 1],
    ['Stanford Marshmallow Test', 'Walter Mischel found children who delayed gratification tended to have better life outcomes, though replication shows context matters greatly.', 'The marshmallow test measured:', ['IQ', 'Delayed gratification', 'Physical strength', 'Musical ability'], 1],
    ['Hermann Ebbinghaus', 'Ebbinghaus pioneered memory research using nonsense syllables, discovering the forgetting curve and spacing effect.', 'Ebbinghaus studied memory using:', ['Nonsense syllables', 'Photographs', 'Music', 'Colors only'], 0],
    ['Dual Process Theory', 'System 1 thinking is fast and intuitive; System 2 is slow, deliberate, and effortful—Kahneman\'s framework for decision-making.', 'System 1 thinking is:', ['Slow and deliberate', 'Fast and intuitive', 'Always accurate', 'Only used in math'], 1],
    ['Social Facilitation', 'Presence of others can enhance performance on simple or well-learned tasks but impair complex or new tasks.', 'Social facilitation improves performance on:', ['Complex new tasks', 'Simple well-learned tasks', 'All tasks equally', 'No tasks'], 1],
    ['Groupthink', 'Irving Janis described how cohesive groups prioritize consensus over critical evaluation, leading to poor decisions.', 'Groupthink prioritizes:', ['Critical dissent', 'Consensus over evaluation', 'Individual creativity', 'External experts'], 1],
    ['Locus of Control', 'Julian Rotter\'s concept: internal locus believes outcomes depend on one\'s actions; external locus attributes outcomes to luck or fate.', 'Internal locus of control means believing outcomes depend on:', ['Luck only', 'One\'s own actions', 'Other people only', 'Random events'], 1],
    ['Sensory Adaptation', 'Prolonged exposure to a constant stimulus reduces neural response—you stop noticing a watch on your wrist or a room\'s smell.', 'Sensory adaptation reduces response to:', ['Changing stimuli', 'Constant stimuli', 'Loud sudden noises', 'New foods only'], 1],
    ['Psychopathology Spectrum', 'Mental health exists on continua; symptoms vary in severity and many disorders share overlapping features rather than clear boundaries.', 'Mental health symptoms exist on:', ['Fixed binary categories only', 'Continua of severity', 'No measurable scale', 'Physical weight only'], 1],
  ],
  Space: [
    ['The Big Bang', 'The universe began approximately 13.8 billion years ago from an extremely hot, dense state and has been expanding ever since.', 'The universe is approximately how old?', ['4.5 billion years', '13.8 billion years', '100 billion years', '1 billion years'], 1],
    ['Black Holes', 'Black holes have gravity so intense that nothing, not even light, can escape beyond the event horizon once crossed.', 'Nothing can escape a black hole past the:', ['Photosphere', 'Event horizon', 'Asteroid belt', 'Kuiper belt'], 1],
    ['Light Speed', 'Light travels at approximately 299,792 kilometers per second in a vacuum—the universal speed limit according to relativity.', 'Light speed in vacuum is about:', ['300,000 km/s', '30,000 km/s', '3,000 km/s', '3,000,000 km/s'], 0],
    ['Milky Way Galaxy', 'Our galaxy is a barred spiral containing 100-400 billion stars, with the Sun located about 26,000 light-years from the center.', 'The Sun is about how far from the galactic center?', ['26,000 light-years', '260 light-years', '2.6 million light-years', '260,000 light-years'], 0],
    ['Mars Exploration', 'Mars has the largest volcano in the solar system, Olympus Mons, standing about 22 km high—nearly three times Mount Everest.', 'Olympus Mons is on:', ['Venus', 'Mars', 'Jupiter', 'Moon'], 1],
    ['Jupiter\'s Great Red Spot', 'This giant anticyclonic storm on Jupiter has raged for at least 400 years and is larger than Earth.', 'The Great Red Spot is a storm on:', ['Saturn', 'Jupiter', 'Neptune', 'Uranus'], 1],
    ['Saturn\'s Rings', 'Saturn\'s rings are mostly ice particles ranging from micrometers to meters, with gaps carved by moon gravitational resonance.', 'Saturn\'s rings are primarily made of:', ['Rock and metal', 'Ice particles', 'Liquid water', 'Hydrogen gas'], 1],
    ['Neutron Stars', 'Formed in supernova explosions, neutron stars pack about 1.4 solar masses into a sphere roughly 20 km across with incredible density.', 'Neutron stars form from:', ['Planetary collisions', 'Supernova explosions', 'Asteroid impacts', 'Solar flares'], 1],
    ['Dark Matter', 'Roughly 27% of the universe is dark matter—invisible mass detected through gravitational effects on galaxies and cosmic structure.', 'Dark matter is detected through:', ['Visible light', 'Gravitational effects', 'Radio waves only', 'X-rays from surfaces'], 1],
    ['Dark Energy', 'About 68% of the universe is dark energy, driving accelerated expansion discovered through distant supernova observations in 1998.', 'Dark energy causes:', ['Universe contraction', 'Accelerated expansion', 'Galaxy formation halt', 'Solar system cooling'], 1],
    ['International Space Station', 'The ISS orbits Earth at ~400 km altitude, completing an orbit every 90 minutes at 28,000 km/h in low Earth orbit.', 'The ISS completes an orbit every:', ['90 minutes', '24 hours', '7 days', '30 days'], 0],
    ['Apollo 11 Moon Landing', 'On July 20, 1969, Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon while Michael Collins orbited above.', 'First Moon landing was in:', ['1965', '1969', '1975', '1980'], 1],
    ['Voyager Probes', 'Launched in 1977, Voyager 1 and 2 explored outer planets and Voyager 1 entered interstellar space in 2012.', 'Voyager 1 entered interstellar space in:', ['1990', '2000', '2012', '2020'], 2],
    ['Hubble Space Telescope', 'Launched in 1990, Hubble revolutionized astronomy with deep field images revealing thousands of galaxies in tiny sky patches.', 'Hubble was launched in:', ['1980', '1990', '2000', '2010'], 1],
    ['James Webb Telescope', 'JWST observes in infrared from the L2 Lagrange point, 1.5 million km from Earth, peering at the early universe and exoplanet atmospheres.', 'JWST primarily observes in:', ['Radio wavelengths', 'Infrared', 'Only visible light', 'Ultraviolet only'], 1],
    ['Exoplanets', 'Over 5,000 exoplanets have been confirmed; methods include transit photometry (Kepler) and radial velocity measurements.', 'Kepler detected exoplanets mainly via:', ['Direct photography', 'Transit photometry', 'Asteroid tracking', 'Solar wind'], 1],
    ['Goldilocks Zone', 'The habitable zone is the orbital range where liquid water could exist on a planet\'s surface given adequate atmosphere.', 'The habitable zone allows:', ['Liquid water on surface', 'Only ice', 'Only gas giants', 'No atmosphere'], 0],
    ['Solar Wind', 'Charged particles streaming from the Sun create the heliosphere and produce auroras when interacting with Earth\'s magnetosphere.', 'Auroras are caused by:', ['Solar wind and magnetosphere', 'Moonlight', 'Volcanic ash', 'Earthquakes'], 0],
    ['Kuiper Belt', 'Beyond Neptune lies the Kuiper Belt—a region of icy bodies including Pluto, comets, and dwarf planets.', 'Pluto resides in the:', ['Asteroid belt', 'Kuiper Belt', 'Oort Cloud center', 'Solar corona'], 1],
    ['Oort Cloud', 'A theoretical spherical shell of icy objects surrounding the solar system, source of long-period comets, extending perhaps 2 light-years.', 'Long-period comets likely originate from:', ['Asteroid belt', 'Oort Cloud', 'Mars', 'Sun\'s core'], 1],
    ['Red Giants', 'When Sun-like stars exhaust hydrogen in their cores, they expand into red giants, engulfing inner planets before shedding outer layers.', 'Red giants form when stars exhaust:', ['Hydrogen in core', 'All iron', 'Neutrons', 'Dark matter'], 0],
    ['White Dwarfs', 'After red giant phase, stars leave behind white dwarfs—Earth-sized remnants of electron-degenerate matter slowly cooling over billions of years.', 'White dwarfs are remnants of:', ['Massive supernovae only', 'Sun-like stars', 'Galaxy collisions', 'Black hole mergers'], 1],
    ['Supernovae', 'Massive stars end in Type II supernovae, briefly outshining entire galaxies and seeding space with heavy elements for new stars and planets.', 'Supernovae distribute:', ['Only hydrogen', 'Heavy elements', 'Nothing', 'Dark energy'], 1],
    ['Pulsars', 'Rapidly rotating neutron stars emit beams of radiation like cosmic lighthouses, discovered by Jocelyn Bell Burnell in 1967.', 'Pulsars are rotating:', ['Black holes', 'Neutron stars', 'Asteroids', 'Comets'], 1],
    ['Cosmic Microwave Background', 'CMB is relic radiation from 380,000 years after the Big Bang, discovered in 1965, providing a baby picture of the universe.', 'The CMB dates to about how long after the Big Bang?', ['1 year', '380,000 years', '1 billion years', '10 billion years'], 1],
    ['Gravitational Waves', 'Ripples in spacetime from merging black holes were first directly detected by LIGO in 2015, confirming Einstein\'s prediction.', 'Gravitational waves were first detected in:', ['1995', '2005', '2015', '2025'], 2],
    ['Time Dilation', 'Einstein\'s relativity shows time passes slower in stronger gravity and at higher velocities—GPS satellites must correct for this daily.', 'GPS satellites must account for:', ['Time dilation from relativity', 'Moon phases', 'Solar flares only', 'Comet trajectories'], 0],
    ['Mercury', 'Mercury has extreme temperature swings from -180°C to 430°C due to negligible atmosphere and slow rotation.', 'Mercury lacks a significant:', ['Core', 'Atmosphere', 'Orbit', 'Gravity'], 1],
    ['Venus', 'Venus has a runaway greenhouse effect with surface temperatures around 465°C and sulfuric acid clouds—hotter than Mercury despite being farther from the Sun.', 'Venus is hot due to:', ['Proximity to Sun only', 'Runaway greenhouse effect', 'Volcanic core only', 'Tidal heating only'], 1],
    ['Earth\'s Magnetosphere', 'Earth\'s magnetic field deflects most solar wind, protecting the atmosphere and enabling life by preventing erosion from charged particles.', 'Earth\'s magnetosphere protects from:', ['Solar wind', 'Asteroid impacts', 'Moon gravity', 'Ocean tides'], 0],
    ['Tides', 'Ocean tides result primarily from the Moon\'s gravitational pull; the Sun contributes about 46% of the spring tide effect.', 'Primary cause of ocean tides is:', ['Wind', 'Moon\'s gravity', 'Earth\'s rotation alone', 'Underwater volcanoes'], 1],
    ['Asteroid Belt', 'Between Mars and Jupiter, the asteroid belt contains millions of rocky bodies—total mass is less than 4% of the Moon\'s.', 'The asteroid belt lies between:', ['Earth and Mars', 'Mars and Jupiter', 'Jupiter and Saturn', 'Saturn and Uranus'], 1],
    ['Comets', 'Comets are icy bodies that develop tails when approaching the Sun—dust tail pushed by radiation, ion tail by solar wind.', 'Comet tails point:', ['Toward the Sun', 'Away from the Sun', 'Toward Earth', 'Randomly'], 1],
    ['Light-Year', 'A light-year is the distance light travels in one year—about 9.46 trillion kilometers—not a unit of time.', 'A light-year measures:', ['Time', 'Distance', 'Mass', 'Temperature'], 1],
    ['Andromeda Galaxy', 'M31 is the nearest major galaxy to the Milky Way, about 2.5 million light-years away, and will merge with us in ~4 billion years.', 'Andromeda is about how far away?', ['2,500 light-years', '2.5 million light-years', '2.5 billion light-years', '25 light-years'], 1],
    ['Stellar Nucleosynthesis', 'Stars fuse hydrogen into helium, and heavier stars create elements up to iron; elements heavier than iron form in supernovae and neutron star mergers.', 'Elements heavier than iron form in:', ['Star cores during fusion', 'Supernovae and mergers', 'Planetary cores only', 'Comet tails'], 1],
    ['Lagrange Points', 'Five gravitational equilibrium points exist in two-body systems; L1-L3 are unstable, L4-L5 can trap objects like Trojan asteroids.', 'Trojan asteroids occupy:', ['Lagrange points', 'Black holes', 'Solar core', 'Earth\'s mantle'], 0],
    ['Space Vacuum', 'Space is not truly empty—it contains sparse particles, radiation, magnetic fields, and cosmic rays, but air pressure is essentially zero.', 'Space has essentially:', ['Sea-level air pressure', 'Zero air pressure', 'Same pressure as Earth', 'Higher pressure than Earth'], 1],
    ['Rocket Equation', 'Tsiolkovsky\'s rocket equation shows velocity depends logarithmically on mass ratio—why multi-stage rockets are necessary for orbit.', 'Multi-stage rockets address:', ['Mass ratio limitations', 'Crew comfort', 'Solar panels', 'Communication delay'], 0],
    ['Sputnik 1', 'Launched October 4, 1957, Sputnik 1 was the first artificial satellite, beginning the Space Age and space race.', 'Sputnik 1 launched in:', ['1947', '1957', '1967', '1977'], 1],
    ['Yuri Gagarin', 'On April 12, 1961, Soviet cosmonaut Yuri Gagarin became the first human in space, completing one orbit of Earth in Vostok 1.', 'First human in space was:', ['Armstrong', 'Gagarin', 'Aldrin', 'Glenn'], 1],
    ['Mars Rovers', 'NASA rovers Spirit, Opportunity, Curiosity, and Perseverance have explored Martian geology, finding evidence of ancient water.', 'Perseverance rover searches for signs of:', ['Ancient life', 'Gold deposits', 'Oil reserves', 'Current cities'], 0],
    ['Europa', 'Jupiter\'s moon Europa likely harbors a subsurface ocean beneath its icy crust, making it a prime astrobiology target.', 'Europa may have a subsurface:', ['Magma ocean', 'Water ocean', 'Oil lake', 'Diamond core'], 1],
    ['Titan', 'Saturn\'s moon Titan has lakes of liquid methane and ethane, a thick nitrogen atmosphere, and is the only moon with substantial atmosphere.', 'Titan\'s lakes contain:', ['Water', 'Liquid methane/ethane', 'Lava', 'Liquid nitrogen only'], 1],
    ['Solar Eclipses', 'Total solar eclipses occur when the Moon perfectly covers the Sun; totality is possible because the Moon is 400x closer and 400x smaller than the Sun.', 'Total eclipses occur when Moon:', ['Is farther than Sun', 'Appears same size as Sun', 'Is invisible', 'Orbits backward'], 1],
    ['Quasars', 'Quasars are extremely luminous active galactic nuclei powered by supermassive black holes accreting matter in the early universe.', 'Quasars are powered by:', ['Supermassive black holes', 'Neutron stars only', 'Comet collisions', 'Dark matter decay'], 0],
    ['Spaghettification', 'Near black holes, tidal forces stretch objects vertically and compress horizontally—a process called spaghettification.', 'Spaghettification is caused by:', ['Tidal forces near black holes', 'Solar wind', 'Magnetic poles', 'Cosmic rays'], 0],
    ['Fermi Paradox', 'If intelligent life is common, where is everybody? The paradox highlights the contradiction between probability estimates and lack of evidence.', 'The Fermi Paradox asks about:', ['Missing dark matter', 'Lack of detected alien civilizations', 'Sun\'s lifespan', 'Moon formation'], 1],
    ['Cosmic Rays', 'High-energy particles from supernovae and other sources constantly bombard Earth; the atmosphere shields surface life from most effects.', 'Cosmic rays are:', ['Low-energy light', 'High-energy particles', 'Liquid water', 'Sound waves'], 1],
    ['Redshift', 'Distant galaxies show spectral lines shifted toward red wavelengths, indicating they are receding from us as the universe expands.', 'Redshift indicates galaxies are:', ['Approaching Earth', 'Receding from us', 'Stationary', 'Invisible'], 1],
    ['Singularity', 'At a black hole singularity, density becomes infinite and known physics breaks down—requiring quantum gravity theories.', 'Physics breaks down at a black hole:', ['Photosphere', 'Singularity', 'Accretion disk edge', 'Jet base'], 1],
  ],
}

// Generate remaining categories programmatically with educational templates
const MORE_CATEGORIES = {
  History: [
    ['Roman Empire Fall', 'The Western Roman Empire fell in 476 AD when Germanic chieftain Odoacer deposed the last emperor Romulus Augustulus.'],
    ['French Revolution', 'Beginning in 1789, the French Revolution overthrew the monarchy and reshaped European politics with ideals of liberty and equality.'],
    ['Industrial Revolution', 'Starting in Britain around 1760, mechanization transformed manufacturing, transportation, and society worldwide.'],
    ['World War I', 'The Great War (1914-1918) introduced trench warfare, chemical weapons, and reshaped global power structures.'],
    ['World War II', 'The deadliest conflict in history (1939-1945) ended with Allied victory and the dawn of the nuclear age.'],
    ['Ancient Egypt', 'Egyptian civilization along the Nile flourished for 3,000 years, building pyramids and developing hieroglyphic writing.'],
    ['Silk Road', 'Ancient trade networks connected China to the Mediterranean, exchanging goods, ideas, religions, and technologies.'],
    ['Renaissance', 'The 14th-17th century European cultural rebirth revived classical learning and sparked scientific and artistic revolution.'],
    ['Printing Press', 'Gutenberg\'s movable type printing (c. 1440) democratized knowledge and accelerated the Reformation and Scientific Revolution.'],
    ['American Revolution', 'Colonial resistance led to independence in 1776, establishing the first modern constitutional republic.'],
  ],
  Science: [
    ['Periodic Table', 'Mendeleev arranged elements by atomic mass in 1869, predicting undiscovered elements with remarkable accuracy.'],
    ['Theory of Evolution', 'Darwin\'s natural selection explains how species adapt over generations through variation and environmental pressure.'],
    ['DNA Structure', 'Watson, Crick, Franklin, and Wilkins revealed DNA\'s double helix in 1953, unlocking molecular biology.'],
    ['Laws of Motion', 'Newton\'s three laws describe inertia, F=ma, and action-reaction—foundations of classical mechanics.'],
    ['Germ Theory', 'Pasteur and Koch established that microorganisms cause disease, revolutionizing medicine and public health.'],
    ['Relativity', 'Einstein\'s theories transformed understanding of space, time, gravity, and mass-energy equivalence (E=mc²).'],
    ['Quantum Mechanics', 'At atomic scales, particles exhibit wave-particle duality and probabilistic behavior described by quantum theory.'],
    ['Photosynthesis', 'Plants convert sunlight, CO₂, and water into glucose and oxygen, sustaining most life on Earth.'],
    ['Plate Tectonics', 'Earth\'s lithosphere consists of moving plates whose interactions cause earthquakes, volcanoes, and mountain building.'],
    ['Big Bang Nucleosynthesis', 'First minutes after the Big Bang created hydrogen, helium, and trace lithium—the universe\'s primordial elements.'],
  ],
  AI: [
    ['Turing Test', 'Alan Turing proposed in 1950 that a machine passes if its text responses are indistinguishable from a human\'s.'],
    ['Dartmouth Conference', 'The 1956 Dartmouth workshop coined "Artificial Intelligence" and launched AI as a formal research field.'],
    ['Neural Networks', 'Inspired by brains, artificial neurons in layers learn patterns through weighted connections and activation functions.'],
    ['Machine Learning', 'Algorithms improve performance on tasks through experience with data rather than explicit programming.'],
    ['Deep Learning', 'Multi-layer neural networks automatically learn hierarchical feature representations from raw data.'],
    ['Backpropagation', 'The algorithm computes gradients to update network weights, enabling efficient training of deep networks.'],
    ['Computer Vision', 'AI systems analyze images and video for object detection, facial recognition, medical imaging, and autonomous vehicles.'],
    ['NLP', 'Natural Language Processing enables machines to understand, generate, and translate human language.'],
    ['Reinforcement Learning', 'Agents learn optimal behavior through trial-and-error interaction, receiving rewards or penalties.'],
    ['Transformers', 'The attention-based architecture powers modern language models, enabling parallel processing of sequences.'],
  ],
  Programming: [
    ['Binary Code', 'Computers process data as binary (0s and 1s); each bit represents the smallest unit of digital information.'],
    ['Algorithms', 'Step-by-step procedures for solving problems; efficiency measured by time and space complexity (Big O notation).'],
    ['Object-Oriented Programming', 'OOP organizes code into objects with encapsulation, inheritance, and polymorphism for modular design.'],
    ['Version Control', 'Git tracks code changes, enables collaboration through branches, merges, and distributed development workflows.'],
    ['APIs', 'Application Programming Interfaces define how software components communicate through defined endpoints and protocols.'],
    ['Databases', 'SQL and NoSQL systems store, query, and manage structured and unstructured data at scale.'],
    ['Recursion', 'A function calling itself to solve problems by breaking them into smaller identical subproblems.'],
    ['Hash Tables', 'Data structures providing O(1) average lookup by mapping keys to values through hash functions.'],
    ['REST Architecture', 'Representational State Transfer uses HTTP methods (GET, POST, PUT, DELETE) for web service design.'],
    ['Testing', 'Unit, integration, and end-to-end tests verify code correctness and prevent regressions during development.'],
  ],
  Business: [
    ['Supply and Demand', 'Market prices emerge from the interaction of supply availability and consumer demand willingness.'],
    ['SWOT Analysis', 'Strategic framework evaluating Strengths, Weaknesses, Opportunities, and Threats for decision-making.'],
    ['Marketing Mix', 'The 4 Ps—Product, Price, Place, Promotion—form the foundation of marketing strategy.'],
    ['ROI', 'Return on Investment measures profitability: (Gain - Cost) / Cost, expressed as a percentage.'],
    ['Lean Startup', 'Eric Ries\'s methodology emphasizes build-measure-learn cycles and validated learning over elaborate planning.'],
    ['Porter\'s Five Forces', 'Framework analyzing industry competition through rivalry, suppliers, buyers, substitutes, and new entrants.'],
    ['Cash Flow', 'The movement of money in and out of a business; positive cash flow is essential for operational survival.'],
    ['Brand Equity', 'The value a brand adds beyond functional benefits, built through recognition, loyalty, and perceived quality.'],
    ['Venture Capital', 'Investment in high-growth startups in exchange for equity, typically targeting technology and innovation sectors.'],
    ['KPIs', 'Key Performance Indicators are measurable values demonstrating how effectively objectives are being achieved.'],
  ],
  Philosophy: [
    ['Socratic Method', 'Socrates taught through questioning to expose assumptions and stimulate critical thinking about beliefs.'],
    ['Plato\'s Forms', 'Plato argued that abstract perfect Forms are more real than physical objects we perceive through senses.'],
    ['Aristotle\'s Ethics', 'Aristotle taught virtue ethics: moral excellence achieved through habit and the golden mean between extremes.'],
    ['Cogito Ergo Sum', 'Descartes\' "I think, therefore I am" established certainty of self-existence as foundation for knowledge.'],
    ['Kant\'s Categorical Imperative', 'Act only according to maxims you could will to become universal law—a deontological moral principle.'],
    ['Utilitarianism', 'Bentham and Mill argued the greatest good for the greatest number should guide ethical decisions.'],
    ['Existentialism', 'Sartre and Camus emphasized individual freedom, choice, and creating meaning in an absurd universe.'],
    ['Stoicism', 'Epictetus, Seneca, and Marcus Aurelius taught focusing on what you control and accepting what you cannot.'],
    ['Nihilism', 'The view that life lacks inherent meaning, purpose, or intrinsic value—a concept explored by Nietzsche.'],
    ['Social Contract', 'Hobbes, Locke, and Rousseau theorized government legitimacy arises from implicit agreements among citizens.'],
  ],
  Geography: [
    ['Plate Boundaries', 'Divergent plates create rifts; convergent plates form mountains; transform boundaries cause earthquakes like San Andreas.'],
    ['Amazon Rainforest', 'The Amazon produces ~20% of Earth\'s oxygen and contains 10% of known species in the world\'s largest rainforest.'],
    ['Sahara Desert', 'Covering 9.2 million km², the Sahara is the world\'s largest hot desert, expanding and contracting over millennia.'],
    ['Ring of Fire', 'The Pacific Ring of Fire contains 75% of world volcanoes and 90% of earthquakes due to tectonic plate boundaries.'],
    ['Nile River', 'At 6,650 km, the Nile is the longest river, sustaining Egyptian civilization for thousands of years.'],
    ['Himalayas', 'Formed by India colliding with Asia, the Himalayas contain Earth\'s highest peaks including Mount Everest at 8,849 m.'],
    ['Great Barrier Reef', 'Australia\'s 2,300 km reef system is the largest coral structure, home to 1,500 fish species.'],
    ['Antarctica', 'The coldest, driest, windiest continent holds 70% of Earth\'s fresh water locked in ice sheets.'],
    ['Demographic Transition', 'Countries shift from high birth/death rates to low rates as they industrialize and urbanize.'],
    ['Latitude and Climate', 'Earth\'s tilt and latitude distribution create climate zones: tropical, temperate, and polar regions.'],
  ],
  'Human Behavior': [
    ['Mirror Effect', 'People unconsciously mimic others\' postures, speech patterns, and expressions, facilitating social bonding.'],
    ['Anchoring Bias', 'First information received disproportionately influences subsequent judgments and negotiations.'],
    ['Loss Aversion', 'Kahneman and Tversky found losses feel roughly twice as painful as equivalent gains feel pleasurable.'],
    ['Social Proof', 'People look to others\' behavior to determine correct action, especially in ambiguous situations.'],
    ['Reciprocity Norm', 'Receiving favors creates obligation to return them—a powerful principle in persuasion and relationships.'],
    ['Scarcity Principle', 'Limited availability increases perceived value and urgency in decision-making.'],
    ['Herd Behavior', 'Individuals in groups sometimes act collectively without centralized direction, seen in markets and crowds.'],
    ['Status Quo Bias', 'People prefer current states of affairs; change requires overcoming inertia and perceived risk.'],
    ['Endowment Effect', 'Owning something increases its perceived value beyond what one would pay to acquire it.'],
    ['Framing Effect', 'How information is presented (gain vs. loss frame) significantly alters choices despite identical outcomes.'],
  ],
}

function getDifficulty(index) {
  if (index % 5 === 0 || index % 5 === 1) return 'easy'
  if (index % 5 === 2 || index % 5 === 3) return 'medium'
  return 'hard'
}

function getXp(difficulty) {
  return difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 35
}

function makeQuiz(cardId, title, fact, category, index) {
  const isTF = index % 3 === 0
  if (isTF) {
    const correct = index % 2 === 0
    return {
      id: `quiz-${cardId}`,
      cardId,
      type: 'true_false',
      question: `True or False: ${title} is a concept studied in ${category}.`,
      options: ['True', 'False'],
      correctIndex: correct ? 0 : 1,
      explanation: correct ? `Correct! This topic relates to ${category}.` : `Actually, this is indeed related to ${category}.`,
    }
  }
  return {
    id: `quiz-${cardId}`,
    cardId,
    type: 'multiple_choice',
    question: `Which field does "${title}" primarily relate to?`,
    options: [category, 'Sports', 'Cooking', 'Fashion'],
    correctIndex: 0,
    explanation: `"${title}" is a ${category} topic. ${fact.slice(0, 120)}...`,
  }
}

function expandCategory(category, baseFacts, targetCount) {
  const cards = []
  const slug = category.toLowerCase().replace(/ /g, '-')
  let idx = 0

  while (cards.length < targetCount) {
    const source = baseFacts[idx % baseFacts.length]
    const num = String(cards.length + 1).padStart(3, '0')
    const id = `${slug}-${num}`
    const difficulty = getDifficulty(cards.length)

    let title, fact, question, options, correctIndex
    if (Array.isArray(source) && source.length >= 6) {
      ;[title, fact, question, options, correctIndex] = source
    } else {
      title = Array.isArray(source) ? source[0] : source.title
      fact = Array.isArray(source) ? source[1] : source.fact
      const aspects = ['fundamentals', 'applications', 'history', 'key figures', 'modern research', 'practical impact', 'theoretical framework', 'cultural significance', 'scientific method', 'future directions']
      const aspect = aspects[cards.length % aspects.length]
      fact = `${fact} Understanding ${aspect} deepens mastery of ${title.toLowerCase()} within ${category}.`
    }

    const card = {
      id,
      title: cards.length >= baseFacts.length ? `${title} (${Math.floor(cards.length / baseFacts.length) + 1})` : title,
      fact,
      category,
      difficulty,
      xpReward: getXp(difficulty),
      quiz: Array.isArray(source) && source.length >= 6
        ? {
            id: `quiz-${id}`,
            cardId: id,
            type: 'multiple_choice',
            question: source[2],
            options: source[3],
            correctIndex: source[4],
            explanation: `The correct answer relates to ${title}. ${fact.slice(0, 100)}...`,
          }
        : makeQuiz(id, title, fact, category, cards.length),
    }
    cards.push(card)
    idx++
  }
  return cards
}

const allCards = []
for (const [category, facts] of Object.entries(CATEGORIES)) {
  allCards.push(...expandCategory(category, facts, 50))
}
for (const [category, facts] of Object.entries(MORE_CATEGORIES)) {
  allCards.push(...expandCategory(category, facts, 50))
}

const outPath = join(__dirname, '..', 'src', 'data', 'knowledge-cards.json')
writeFileSync(outPath, JSON.stringify(allCards, null, 2))
console.log(`Generated ${allCards.length} cards -> ${outPath}`)
