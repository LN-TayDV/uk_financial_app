"""nts.uk.shr.repo.RepoArtifacts — Maven artifact coordinates in uk.repo/."""
from __future__ import annotations


class RepoArtifacts:
    """Coordinates for published JARs under uk.repo (Java port)."""

    GROUP = "nts.uk"
    VERSION = "0.0.1"

    CORE = "nts.uk.core.web"
    PLATFORM = CORE  # deprecated alias
    VUE = "nts.uk.vue.web"

    def __init__(self) -> None:
        raise TypeError("RepoArtifacts is a static utility class")

    @staticmethod
    def coreRepoFolder() -> str:
        return "uk.core"

    @staticmethod
    def coreJarPath() -> str:
        return f"{RepoArtifacts.coreRepoFolder()}/{RepoArtifacts.CORE}.jar"

    @staticmethod
    def vueRepoFolder() -> str:
        return "uk.vue"

    @staticmethod
    def vueJarPath() -> str:
        return f"{RepoArtifacts.vueRepoFolder()}/{RepoArtifacts.VUE}.jar"

    @staticmethod
    def shrPubArtifactId(webAppId: str) -> str:
        return f"nts.shr.{webAppId}"

    @staticmethod
    def shrPubRepoFolder(webAppId: str) -> str:
        return f"uk.{webAppId}"

    @staticmethod
    def shrPubJarPath(webAppId: str) -> str:
        return (
            f"{RepoArtifacts.shrPubRepoFolder(webAppId)}/"
            f"{RepoArtifacts.shrPubArtifactId(webAppId)}.jar"
        )
