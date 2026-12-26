# The 3D icons

Every icon is a small model in `models.py`, rendered in Blender. To change one or add one:

    pip install bpy pillow numpy
    cd scripts/icons
    python go.py 384 72 cloud          # render one icon to r/cloud.png, or leave out the name for all
    python mascot.py hop 24 440 40     # the mascot films: hop or juggle
    python pack.py ../../public/icons  # shrink them for the site

The renders in `r/` and `m/` are not kept in git.
