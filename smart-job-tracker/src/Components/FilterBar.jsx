function FilterBar({ currentFilter, onChangeFilter }) {
    return (
        <div>
            <button onClick={() => onChangeFilter("All")}>All</button>
            <button onClick={() => onChangeFilter("Applied")}>Applied</button>
            <button onClick={() => onChangeFilter("Interview")}>Interview</button>
            <button onClick={() => onChangeFilter("Offer")}>Offer</button>
            <button onClick={() => onChangeFilter("Rejected")}>Rejected</button>
        </div>
    );
}

export default FilterBar;