"""nts.uk.shr.integration.WebAppBridge — cross-webapp pub API bridge."""
from __future__ import annotations

from abc import ABC, abstractmethod

from nts.uk.shr.repo.repo_artifacts import RepoArtifacts


class WebAppBridge(ABC):
    """
    Cross-webapp communication via uk.repo — each product has nts.shr.{fn|com|at}.
    """

    @abstractmethod
    def webAppId(self) -> str:
        """Return fn | com | at."""
        ...

    def repoArtifactId(self) -> str:
        return RepoArtifacts.shrPubArtifactId(self.webAppId())

    def repoFolder(self) -> str:
        return RepoArtifacts.shrPubRepoFolder(self.webAppId())

    def repoJarPath(self) -> str:
        return RepoArtifacts.shrPubJarPath(self.webAppId())
