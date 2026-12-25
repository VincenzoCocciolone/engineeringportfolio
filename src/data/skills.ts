export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages and environments used for modeling, firmware, and embedded projects.',
    skills: ['C/C++', 'MATLAB', 'Arduino IDE'],
  },
  {
    id: 'software',
    title: 'Software & Tools',
    description: 'Engineering, design, productivity, and collaboration tools from coursework and projects.',
    skills: ['MATLAB/Simulink', 'OrCAD PSpice', 'Altium Designer', 'SolidWorks', 'Excel', 'Word', 'GitHub'],
  },
  {
    id: 'hardware',
    title: 'Hardware & Lab',
    description: 'Platforms and lab practices used to prototype, measure, and debug physical systems.',
    skills: ['Arduino', 'ESP32', 'ESP32-CAM', 'Oscilloscopes', 'Breadboard Prototyping', 'Soldering'],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    description: 'Technical areas represented in my academic and project experience.',
    skills: ['Circuit Analysis', 'PCB Design', 'Embedded Systems', 'Hardware Debugging', '3D Printing'],
  },
];
