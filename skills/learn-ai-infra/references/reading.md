# AI infrastructure engineer: reading

## What to read in the documentation

### Kubernetes
- Create a cluster (https://kubernetes.io/docs/tutorials/kubernetes-basics/create-cluster/): A small one on your laptop
- Deploy an app (https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/): Say what should run
- Explore your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/explore/): Look inside when it fails
- Expose your app (https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/): Let others reach it
- Scale and update (https://kubernetes.io/docs/tutorials/kubernetes-basics/scale/): More copies, then a new version
- Skip for now: Building a cluster by hand

### PyTorch Distributed
- Overview (https://docs.pytorch.org/tutorials/beginner/dist_overview.html): Which way fits your model
- Distributed data parallel (https://docs.pytorch.org/tutorials/intermediate/ddp_tutorial.html): Same model, more data
- Fully sharded data parallel (https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html): When the model does not fit
- Skip for now: Remote procedure calls

### Ray
- A gentle walkthrough (https://docs.ray.io/en/latest/core/examples/gentle_walkthrough.html): Functions on many machines
- Key concepts (https://docs.ray.io/en/latest/core/key-concepts.html): Tasks, actors and objects
- Ray Train overview (https://docs.ray.io/en/latest/train/overview.html): Training across machines
- Skip for now: The reinforcement learning library
