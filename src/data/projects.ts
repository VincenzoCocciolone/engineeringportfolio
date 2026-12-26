export interface Project {
  id: string;
  title: string;
  tagline: string;
  tags: string[];
  year: string;
  context: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  problem: string;
  approach: string[];
  outcome: string[];
  stack: { label: string; items: string[] }[];
}

export const projects: Project[] = [
  {
    id: 'dual-axis-solar-tracker',
    title: 'Dual-Axis Solar Tracking System',
    tagline:
      'An Arduino-based tracker that uses photoresistors and servo motors to align a solar panel with the strongest light source.',
    tags: ['Arduino', 'Embedded C/C++', 'Sensors', 'Servo Control'],
    year: 'Mar. 2026 – Apr. 2026',
    context: 'Arduino project',
    image: '/Solar.jpg',
    imageAlt: 'Vincenzo’s dual-axis solar tracking system with an Arduino, wiring, and solar panel',
    imageNote: 'Project photo',
    problem:
      'A solar panel’s orientation affects how much light it receives. This project addressed the challenge of automatically aligning a panel with the strongest light source instead of leaving its position fixed.',
    approach: [
      'Designed and built a dual-axis system using an Arduino, photoresistors (LDRs), servo motors, and a small solar panel.',
      'Developed embedded C/C++ code to process sensor data and control horizontal and vertical servo movement in real time.',
      'Integrated and calibrated multiple analog sensors and tracking thresholds to improve system responsiveness and positioning accuracy.',
    ],
    outcome: [
      'Built an integrated dual-axis solar tracking prototype that responds to changes in light direction.',
      'Improved responsiveness and positioning accuracy through sensor calibration and threshold adjustment.',
      'Strengthened experience with analog sensor integration, embedded control logic, and electromechanical prototyping.',
    ],
    stack: [
      { label: 'Hardware', items: ['Arduino', 'LDR photoresistors', 'Servo motors', 'Solar panel'] },
      { label: 'Software', items: ['Embedded C/C++', 'Analog sensor processing', 'Tracking thresholds'] },
    ],
  },
  {
    id: 'esp32-cam-motion-detection',
    title: 'PIR Motion Sensor Photocapture',
    tagline:
      'A motion-activated image capture system built with a PIR sensor and an ESP32-CAM microcontroller.',
    tags: ['ESP32-CAM', 'Embedded C/C++', 'PIR Sensor', 'Hardware Debugging'],
    year: 'Oct. 2025 – Nov. 2025',
    context: 'ESP32 project',
    image: '/PIR.png',
    imageAlt: 'Vincenzo’s ESP32-CAM and PIR motion sensor prototype on a breadboard',
    imageNote: 'Project photo',
    problem:
      'The project required a compact system that could detect a motion event and respond by capturing an image. The challenge was integrating the motion sensor, camera, and microcontroller so the system responded reliably.',
    approach: [
      'Designed a motion-activated image capture system using a PIR sensor and an ESP32-CAM microcontroller.',
      'Programmed embedded C/C++ logic to detect motion events and trigger automatic image capture.',
      'Integrated and debugged the sensor, camera, and microcontroller hardware and software through iterative testing.',
    ],
    outcome: [
      'Built an integrated PIR-triggered photocapture prototype.',
      'Improved detection reliability and system performance through iterative testing and hardware/software debugging.',
      'Gained practical experience connecting sensor events to camera control on an ESP32-CAM platform.',
    ],
    stack: [
      { label: 'Hardware', items: ['ESP32-CAM', 'PIR sensor', 'Breadboard prototype'] },
      { label: 'Software', items: ['Embedded C/C++', 'Motion-event logic', 'Automatic image capture'] },
    ],
  },
  {
    id: 'adaptive-traffic-light-system',
    title: 'Adaptive Traffic Light System',
    tagline:
      'A team-built Arduino prototype that detects vehicle presence and dynamically sequences traffic lights across multiple lanes.',
    tags: ['Arduino', 'Ultrasonic Sensors', '3D Printing', 'Team Project'],
    year: 'Aug. 2026 – Sept. 2026',
    context: 'Arduino & 3D printing project',
    image: '/Traffic.png',
    imageAlt: 'Arduino-based traffic light prototype with ultrasonic sensors and LED signals',
    imageNote: 'Project photo',
    problem:
      'The project addressed how an intersection prototype could detect vehicle presence and adjust its traffic signals to represent changing traffic flow across multiple lanes.',
    approach: [
      'Collaborated with a team of three to design an Arduino-based traffic signaling prototype.',
      'Implemented ultrasonic-sensor vehicle detection and programmed LED traffic light sequencing with an Arduino microcontroller.',
      'Engineered and fabricated a 3D-printed intersection model to mount breadboards and prototype electronic components.',
      'Integrated ultrasonic sensors, LEDs, and circuitry into the physical system to simulate intersection traffic control.',
    ],
    outcome: [
      'Created a physical multi-lane traffic intersection prototype with sensor-based vehicle detection and LED signaling.',
      'Contributed to the integration of the electronic components, Arduino control, and 3D-printed structure.',
      'Built experience collaborating on a team while troubleshooting a combined mechanical, electrical, and software system.',
    ],
    stack: [
      { label: 'Hardware', items: ['Arduino', 'Ultrasonic sensors', 'LEDs', 'Breadboards'] },
      { label: 'Fabrication', items: ['3D-printed intersection model', 'Prototyping circuitry'] },
    ],
  },
  {
    id: 'xrp-robotics-project',
    title: 'XRP Robotics Project',
    tagline:
      'A group robotics project focused on autonomous movement, sensor-based navigation, and improving motion accuracy.',
    tags: ['Robotics', 'Motors', 'Control Logic', 'Team Project'],
    year: 'Apr. 2026 – May 2026',
    context: 'Robotics engineering project',
    image: '/XRP.jpg',
    imageAlt: 'XRP robot built for autonomous movement and sensor-based navigation',
    imageNote: 'Project photo',
    problem:
      'The project focused on building and programming an XRP robot to perform autonomous movement and sensor-based navigation tasks while combining motor behavior, control logic, and onboard sensor input.',
    approach: [
      'Built and programmed an XRP robot to perform autonomous movement and sensor-based navigation tasks.',
      'Worked with motors, control logic, and onboard sensors to improve movement accuracy.',
      'Collaborated with the group to troubleshoot hardware and software integration issues.',
    ],
    outcome: [
      'Built and programmed an XRP robot capable of autonomous movement and sensor-based navigation tasks.',
      'Improved movement accuracy by tuning the interaction between motors, control logic, and onboard sensors.',
      'Developed practical experience collaborating through hardware and software integration issues.',
    ],
    stack: [
      { label: 'Hardware', items: ['XRP robot', 'Motors', 'Onboard sensors'] },
      { label: 'Software', items: ['Control logic', 'Autonomous movement', 'Sensor-based navigation'] },
    ],
  },
];
