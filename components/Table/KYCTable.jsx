import { FixedSizeList as List } from "react-window";
import AutoSizer from "react-virtualized-auto-sizer";
import { useMemo, useState } from "react";
import { Paper, Select, MenuItem, Pagination, TextField, InputLabel, FormControl } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ButtonComponent from "../Buttons/button";
import BasicSelect from "../Fields/SelectField";
import FormBanner from "../Forms/FormBanner";

const Row = ({ index, style, data }) => {
  const row = data[index];
  return (
    <div
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        padding: "0.75rem 1rem",
        borderBottom: "1px solid #e0e0e0",
      }}
      className="text-sm bg-white hover:bg-gray-50"
    >
      <div style={{ flex: 1 }}>{row.kyc}</div>
      <div style={{ flex: 2 }}>{row.name}</div>
      <div style={{ flex: 2 }}>{row.mobile}</div>
      <div style={{ flex: 2 }}>{row.pan || "-"}</div>
      <div style={{ flex: 2 }}>{row.passport || "-"}</div>
      <div style={{ flex: 1 }}>
        <button className="text-blue-600 hover:underline">Select</button>
        
      </div>
    </div>
  );
};

const generateKYCRow = (i) => {
  const names = ["Ram", "Sita", "Hari", "Gita", "Ramesh", "Sabita"];
  const randName = names[Math.floor(Math.random() * names.length)] + " " + i;
  return {
    id: i,
    kyc: (100000 + i).toString(),
    name: randName,
    mobile: "981" + (1000000 + i).toString().padStart(7, "0"),
    pan: Math.random() < 0.5 ? "" : (100000000 + i).toString(),
    passport: Math.random() < 0.5 ? "" : (1000 + i).toString(),
  };
};

export default function KYCVirtualizedList({ setSearchKYC }) {
  const totalCount = 200000;
  const [searchField, setSearchField] = useState("name");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(100);

  const allRows = useMemo(() => {
    const rows = [];
    for (let i = 0; i < totalCount; i++) {
      rows.push(generateKYCRow(i));
    }
    return rows;
  }, []);

  const filteredRows = useMemo(() => {
    return allRows.filter((row) =>
      !searchText ||
      row[searchField]?.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText, searchField, allRows]);

  const paginatedRows = useMemo(() => {
    if (pageSize === "all") return filteredRows;
    const start = (page - 1) * parseInt(pageSize);
    return filteredRows.slice(start, start + parseInt(pageSize));
  }, [filteredRows, page, pageSize]);

  return (
    <div className="w-full bg-gray-100 min-h-screen">
    

      <FormBanner/>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 gap-4 bg-white border-b">
        <div className="flex items-center gap-4 flex-wrap">
          <FormControl variant="outlined" size="small">
            <InputLabel>Field</InputLabel>
            <Select
              label="Field"
              value={searchField}
              onChange={(e) => {
                setSearchField(e.target.value);
                setPage(1);
              }}
              style={{ minWidth: 120 }}
            >
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="kyc">KYC</MenuItem>
              <MenuItem value="mobile">Mobile</MenuItem>
              <MenuItem value="pan">PAN</MenuItem>
              <MenuItem value="passport">Passport</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Contains..."
            variant="outlined"
            size="small"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setPage(1);
            }}
          />

          <FormControl variant="outlined" size="small">
            <InputLabel>Rows per page</InputLabel>
            <Select
              label="Rows per page"
              value={pageSize}
              onChange={(e) => {
                setPageSize(e.target.value);
                setPage(1);
              }}
              style={{ minWidth: 140 }}
            >
              {[50, 100, 200, 500, "all"].map((size) => (
                <MenuItem key={size} value={size}>
                  {size === "all" ? "All" : `${size}`}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <ButtonComponent
          label="Close"
          onClick={() => setSearchKYC(false)}
          startIcon={<CloseIcon />}
          variant="outlined"
          color="error"
        />
      </div>

      {/* Table */}
      <Paper
        sx={{
          height: "70vh",
          width: "95%",
          margin: "auto",
          mt: 2,
          border: "1px solid #ccc",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="flex bg-gray-100 font-semibold text-sm px-4 py-2 border-b border-gray-300">
          <div style={{ flex: 1 }}>KYC Code</div>
          <div style={{ flex: 2 }}>Insured Name</div>
          <div style={{ flex: 2 }}>Mobile</div>
          <div style={{ flex: 2 }}>PAN/VAT</div>
          <div style={{ flex: 2 }}>Passport No.</div>
          <div style={{ flex: 1 }}>Action</div>
        </div>
        <div className="flex-1">
          <AutoSizer>
            {({ height, width }) => (
              <List
                height={height}
                itemCount={paginatedRows.length}
                itemSize={48}
                width={width}
                itemData={paginatedRows}
              >
                {Row}
              </List>
            )}
          </AutoSizer>
        </div>
      </Paper>

      {/* Pagination */}
      <div className="w-[95%] mx-auto flex items-center justify-between text-sm text-gray-600 mt-2">
        <div>
          Showing {paginatedRows.length} of {filteredRows.length}
        </div>
        {pageSize !== "all" && (
          <Pagination
            count={Math.ceil(filteredRows.length / parseInt(pageSize))}
            page={page}
            onChange={(e, newPage) => setPage(newPage)}
            size="small"
            color="primary"
          />
        )}
      </div>
    </div>
  );
}
