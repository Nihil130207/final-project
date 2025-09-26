$(document).ready(function() {
    
    // Initial cost variables
    let totalActivitiesCost = 0;

    // Function to calculate and update the total budget
    function updateBudget() {
        // Get costs from Accommodation and Transport dropdowns
        const transportCost = parseFloat($('#transport-select').val() || 0);
        const accommodationCost = parseFloat($('#accommodation-select').val() || 0);
        
        // Calculate the grand total
        const grandTotal = transportCost + accommodationCost + totalActivitiesCost;

        // Update display elements
        $('#transport-cost').text(`$${transportCost.toFixed(2)}`);
        $('#accommodation-cost').text(`$${accommodationCost.toFixed(2)}`);
        $('#activities-cost').text(`$${totalActivitiesCost.toFixed(2)}`);
        $('#total-budget').text(`$${grandTotal.toFixed(2)}`);
    }

    // --- 1. Handle Transport/Accommodation Cost Changes ---
    // Listen for changes on the budget-item dropdowns
    $('#transport-select, #accommodation-select').on('change', function() {
        updateBudget();
    });

    // --- 2. Handle Activity Addition (Itinerary & Budget) ---
    $('#add-activity-btn').on('click', function() {
        const name = $('#activity-name').val().trim();
        const date = $('#activity-date').val();
        const time = $('#activity-time').val();
        const cost = parseFloat($('#activity-cost').val()) || 0;

        if (!name || !date || !time) {
            alert('Please enter a name, date, and time for the activity.');
            return;
        }

        // Remove the placeholder if it exists
        $('#itinerary-placeholder').remove();

        // Build the new itinerary list item HTML
        const newActivityItem = $(`
            <li class="list-group-item" data-cost="${cost}">
                <div>
                    <strong>${name}</strong>
                    <br>
                    <small class="text-muted">
                        <i class="fas fa-calendar-alt me-1"></i> ${date} at ${time} 
                        (<span class="text-success">$${cost.toFixed(2)}</span>)
                    </small>
                </div>
                <i class="fas fa-trash-alt delete-activity-btn"></i>
            </li>
        `);

        // Add the new item to the list
        $('#itinerary-list').append(newActivityItem);

        // Update the total activity cost
        totalActivitiesCost += cost;
        updateBudget();

        // Clear input fields for next entry
        $('#activity-name').val('');
        $('#activity-date').val('');
        $('#activity-time').val('');
        $('#activity-cost').val('0');
    });

    // --- 3. Handle Activity Deletion ---
    // Use event delegation for dynamically created elements
    $('#itinerary-list').on('click', '.delete-activity-btn', function() {
        const listItem = $(this).closest('li');
        const costToRemove = parseFloat(listItem.data('cost'));
        
        // Update the total activity cost
        totalActivitiesCost -= costToRemove;
        updateBudget();

        // Remove the list item from the DOM
        listItem.remove();
        
        // If the list is empty, restore the placeholder
        if ($('#itinerary-list').children().length === 0) {
             $('#itinerary-list').html('<li class="list-group-item text-muted text-center" id="itinerary-placeholder">No activities added yet.</li>');
        }
    });
    
    // Initial budget calculation on load
    updateBudget();
});