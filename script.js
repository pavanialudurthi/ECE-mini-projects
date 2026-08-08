// Search Projects

function searchProjects() {

    let searchText =
        document.getElementById("searchBox").value.toLowerCase();

    let projects =
        document.getElementsByClassName("project-card");

    for (let i = 0; i < projects.length; i++) {

        let projectName =
            projects[i]
            .getElementsByTagName("h3")[0]
            .innerText
            .toLowerCase();

        if (projectName.includes(searchText)) {

            projects[i].style.display = "block";

        } else {

            projects[i].style.display = "none";

        }
    }
}


// Project Details

function showDetails(projectName) {

    let details = "";

    if (projectName === "Automatic Street Light") {

        details =
        "Automatic Street Light uses an LDR sensor to detect darkness. " +
        "When the surrounding light decreases, the circuit switches ON the light.";

    }

    else if (projectName === "Fire Alarm System") {

        details =
        "The Fire Alarm System detects the presence of flame using a flame sensor " +
        "and activates a buzzer to provide an alert.";

    }

    else if (projectName === "Gas Leakage Detector") {

        details =
        "The Gas Leakage Detector uses an MQ-2 sensor to detect certain gases " +
        "and provides an alert using a buzzer.";

    }

    else if (projectName === "Rain Detection System") {

        details =
        "The Rain Detection System uses a rain sensor to detect rainfall " +
        "and activates an indicator or buzzer.";

    }

    else if (projectName === "Water Level Indicator") {

        details =
        "The Water Level Indicator detects different water levels " +
        "and indicates them using LEDs.";

    }

    else if (projectName === "Heart Rate Monitor") {

        details =
        "The Heart Rate Monitor uses a suitable sensor to detect heart rate " +
        "and can display the reading using a microcontroller and display.";

    }

    alert(
        "PROJECT: " + projectName +
        "\n\n" +
        details
    );
}


// Contact Form

function sendMessage(event) {

    event.preventDefault();

    let name =
        document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! Your message has been received."
    );

    document.querySelector("form").reset();
}