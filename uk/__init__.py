"""uk package - Financial Application Domain Modules."""

# Expose submodules
try:
    from . import core
    from . import fn
    from . import vue
except ImportError:
    # Submodules may not be installed as subpackages
    pass

__all__ = ['core', 'fn', 'vue']