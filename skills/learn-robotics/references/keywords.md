# Robotics: keywords

## Keywords

A star marks a word that is often asked in interviews.

### Need to know
- Actuator *: Makes it move.
- Arduino: A simple board for sensors and motors.
- Autonomy: How much it does alone.
- Battery: Its energy, and often its limit.
- Chassis: The body that holds everything.
- Controller: The computer that decides.
- Coordinate: Where something is.
- DC motor: Simple and fast.
- Degrees of freedom *: How many ways it can move.
- Differential drive *: Two wheels at different speeds make it turn.
- Emergency stop: One button that always works.
- Encoder *: Counts how far something turned.
- End effector *: The tool at the end of an arm.
- Gearbox: Less speed, more force.
- Gripper: A hand that holds.
- Joint and link: Where it bends, and the part between.
- Loop: Sense, think, act, again.
- Map: What the robot knows about the place.
- Motor driver: Gives a motor the current a small chip cannot.
- Obstacle: What it must not touch.
- Payload: What it can carry.
- PWM *: Fast on and off, to set speed.
- Python and C++: The two usual languages.
- Raspberry Pi: A small full computer.
- Robot *: A machine that senses, decides and moves.
- ROS 2 *: Shared software parts for robots.
- Sensor: Tells the robot about the world.
- Servo motor *: Goes to an angle and holds it.
- Simulator: Practise without breaking anything.
- Speed: How fast it moves.
- Stepper motor *: Moves in small exact steps.
- Teleoperation: A person drives it from far away.
- Torque: Turning force.

### Technical
- A star *: Finds a short path, guided by a good guess.
- Behaviour tree *: Decisions as a tree of small tasks.
- Cost map *: Where it is dangerous or slow to go.
- DH parameters *: Four numbers for each joint.
- Dijkstra *: Finds the shortest path by looking in all directions.
- Drift *: Small errors that add up.
- Dynamics *: The forces behind the movement.
- Extended Kalman filter *: The same for curved movement.
- Finite state machine *: Clear states and the events between them.
- Forward kinematics *: From joint angles to the hand's position.
- Gimbal lock *: Two axes line up, and one direction is lost.
- GPS *: Position from satellites. Not good indoors.
- Holonomic *: Can move in any direction at once. A car cannot.
- Homogeneous transform *: One matrix for turning and moving.
- Impedance control *: Acting like a soft spring when touching.
- IMU *: Measures turning and acceleration.
- Inverse kinematics *: From a wanted position to the angles.
- Jacobian *: Joins joint speeds to hand speed.
- Kalman filter *: Guess, measure, correct.
- LiDAR *: Measures distance with light.
- Localization *: Finding your place on a known map.
- Loop closure *: "I have been here before." It repairs the map.
- Model predictive control *: Plan a little ahead, do the first step, plan again.
- Occupancy grid *: A map of squares: free, full or unknown.
- Odometry *: Working out position from wheel turns. The error grows.
- Open and closed loop *: Act and hope, or measure and correct.
- Overshoot *: It goes too far and comes back.
- Particle filter *: Many guesses, and the good ones survive.
- Path planning *: Finding a way without touching anything.
- PID controller *: Corrects from the error now, before, and how it changes.
- Quaternion *: Four numbers for a turn, with no locked position.
- Rotation matrix *: A turn written as numbers.
- RRT *: Grows random branches until it reaches the goal.
- Sensor fusion *: Joining several weak senses into a good one.
- Singularity *: A pose where the arm loses a direction.
- SLAM *: Making the map and finding your place at once.
- Trajectory *: A path with times.
- Workspace *: Everywhere the hand can reach.

### For building
- Camera calibration *: Learning how your lens bends the world.
- Cobot: Made to work beside people.
- Computer vision *: Finding things in pictures.
- Depth camera: A picture with distances.
- Fail-safe: When something breaks, it stops safely.
- Field test: Mud, sun and children. The real exam.
- Gazebo: A simulator that works with ROS.
- Imitation learning *: Learning from a person's example.
- Latency: The delay between seeing and moving.
- Launch file: Starts many nodes together.
- Mean time between failures: How long it runs before it needs you.
- MoveIt: Ready planning for arms.
- Nav2: Ready navigation for ROS 2.
- Node *: One small program in ROS.
- Object detection: What is it, and where?
- Publisher and subscriber *: One speaks, others listen.
- Real time: On time, every time.
- Reinforcement learning *: Learning from trial and reward.
- Rosbag: A recording you can play again.
- RViz: Shows what the robot believes.
- Service and action *: A quick question, or a long job with progress.
- Sim-to-real gap *: It worked in the simulator.
- TF *: Keeps track of all coordinate frames.
- Topic *: A named stream of messages.
- URDF *: A file that describes the robot's body.
