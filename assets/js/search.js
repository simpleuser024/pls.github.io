$(document).ready(function () {

    $("#searchInput").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        let resultBox = $("#searchResults");

        resultBox.empty();

        if (value === "") {
            resultBox.hide();
            return;
        }

        let filtered = searchData.filter(item =>
            item.title.toLowerCase().includes(value)
        );

        if (filtered.length === 0) {
            resultBox.append("<div>No results found</div>");
        } else {
            filtered.forEach(item => {
                resultBox.append(`
          <div onclick="window.location.href='${item.url}'">
            <strong>${item.title}</strong>
            <small style="opacity:.6"> (${item.category})</small>
          </div>
        `);
            });
        }

        resultBox.show();
    });

});

