function setupAnchors() {
    const anchors = document.getElementsByClassName("navbar__link");
    if (!anchors) {
        console.error("navbar anchors are not available");
        return;
    }

    for (let i = 0; i < anchors.length; i++) {
        const anchor = anchors.item(i);
        if (!anchor) {
            console.error("anchor not available");
            return;
        }

        anchor.addEventListener("click", function(e) {
            e.preventDefault();

            const newAnchor = e.target;
            const currentAnchors = document.getElementsByClassName("navbar__link_active");
            const currentAnchor = currentAnchors.item(0);
            if (!newAnchor || !currentAnchor) {
                console.error("anchors are not available");
                return;
            }

            const newAnchorID = newAnchor.dataset.anchorId;
            const currentAnchorID = currentAnchor.dataset.anchorId;
            if (!newAnchorID || !currentAnchorID) {
                console.error("anchor IDs are not available");
                return;
            }

            const newSection = document.getElementById(newAnchorID);
            const currentSection = document.getElementById(currentAnchorID);
            if (!newSection || !currentSection) {
                console.error("sections are not available");
                return;
            }

            newAnchor.classList.toggle("navbar__link_active");
            currentAnchor.classList.toggle("navbar__link_active");
            newSection.classList.toggle("hidden");
            currentSection.classList.toggle("hidden");
        });
    }
}

function toggleMobileNavbar() {
    const navbar = document.getElementById("navbar-root");
    if (!navbar) {
        console.error("navbar is unavailable");
        return;
    }

    const background = document.getElementById("navbar-background");
    if (!background) {
        console.error("navbar background is unavailable");
        return;
    }

    background.classList.toggle("navbar_hidden");
    navbar.classList.toggle("navbar_hidden-mobile");
}

function setupMobileNavbar() {
    const button = document.getElementById("sidebar-button");
    if (!button) {
        console.error("button is not available");
        return;
    }

    button.addEventListener("click", (event) => {
        event.preventDefault();
        toggleMobileNavbar();
    });

    const background = document.getElementById("navbar-background");
    if (!background) {
        console.error("navbar background is not available");
        return;
    }

    background.addEventListener("click", (event) => {
        event.preventDefault();
        toggleMobileNavbar();
    });
}

function main() {
    setupAnchors();
    setupMobileNavbar();
}
