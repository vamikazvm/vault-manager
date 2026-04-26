import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import { RichTreeView } from "@mui/x-tree-view/RichTreeView";

const generateId = () => Math.random().toString(36).substring(2, 9);

const NODE_TYPES = [
  { value: "platform", label: "Platform" },
  { value: "credential", label: "Credential" },
];

const createNode = (overrides = {}) => ({
  id: generateId(),
  label: "New Node",
  type: "platform",
  username: "",
  password: "",
  children: [],
  ...overrides,
});

export default function Platforms() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  // ---------- TREE HELPERS ----------
  const updateTree = (tree, id, updater) =>
    tree.map((node) => {
      if (node.id === id) return updater(node);
      return {
        ...node,
        children: updateTree(node.children || [], id, updater),
      };
    });

  const addChild = (tree, parentId) =>
    updateTree(tree, parentId, (node) => ({
      ...node,
      children: [...(node.children || []), createNode()],
    }));

  const deleteNode = (tree, id) =>
    tree
      .filter((n) => n.id !== id)
      .map((n) => ({
        ...n,
        children: deleteNode(n.children || [], id),
      }));

  // ---------- HANDLERS ----------
  const handleAddRoot = () => {
    setItems((prev) => [...prev, createNode({ label: "New Platform" })]);
  };

  const handleLabelChange = (id, label) => {
    setItems((prev) =>
      updateTree(prev, id, (node) => ({ ...node, label }))
    );
  };

  const handleSelect = (event, id) => setSelectedId(id);

  const findNode = (tree, id) => {
    for (let n of tree) {
      if (n.id === id) return n;
      const found = findNode(n.children || [], id);
      if (found) return found;
    }
    return null;
  };

  const selectedNode = findNode(items, selectedId);

  const handleUpdateField = (field, value) => {
    setItems((prev) =>
      updateTree(prev, selectedId, (node) => ({
        ...node,
        [field]: value,
      }))
    );
  };

  const handleSave = async () => {
    console.log(items)
  };

  // ---------- UI ----------
  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Platforms Manager
      </Typography>

      <Box display="flex" gap={3}>
        {/* LEFT PANEL */}
        <Paper sx={{ width: 320, p: 2 }} variant="outlined">
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Typography fontWeight={600}>Platforms</Typography>
            <Button size="small" onClick={handleAddRoot}>
              + Add
            </Button>
          </Box>

          <Divider />

          <Box mt={2}>
            <RichTreeView
              items={items}
              isItemEditable
              onItemLabelChange={handleLabelChange}
              onSelectedItemsChange={handleSelect}
              sx={{
                "& .MuiTreeItem-content": {
                  borderRadius: 1,
                  px: 1,
                  py: 0.5,
                },
              }}
            />
          </Box>
        </Paper>

        {/* RIGHT PANEL */}
        <Paper sx={{ flex: 1, p: 3 }} variant="outlined">
          {!selectedNode && (
            <Typography color="text.secondary">
              Select a node to edit details
            </Typography>
          )}

          {selectedNode && (
            <Box display="flex" flexDirection="column" gap={2}>
              <Typography fontWeight={600}>Node Details</Typography>

              <TextField
                label="Label"
                value={selectedNode.label}
                onChange={(e) =>
                  handleUpdateField("label", e.target.value)
                }
                fullWidth
              />

              <TextField
                select
                label="Type"
                value={selectedNode.type}
                onChange={(e) =>
                  handleUpdateField("type", e.target.value)
                }
                fullWidth
              >
                {NODE_TYPES.map((t) => (
                  <MenuItem key={t.value} value={t.value}>
                    {t.label}
                  </MenuItem>
                ))}
              </TextField>

              {selectedNode.type === "credential" && (
                <>
                  <TextField
                    label="Username"
                    value={selectedNode.username}
                    onChange={(e) =>
                      handleUpdateField("username", e.target.value)
                    }
                    fullWidth
                  />
                  <TextField
                    label="Password"
                    type="password"
                    value={selectedNode.password}
                    onChange={(e) =>
                      handleUpdateField("password", e.target.value)
                    }
                    fullWidth
                  />
                </>
              )}

              <Divider />

              <Box display="flex" gap={1}>
                <Button
                  variant="outlined"
                  onClick={() => setItems((p) => addChild(p, selectedId))}
                >
                  Add Child
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => setItems((p) => deleteNode(p, selectedId))}
                >
                  Delete
                </Button>
              </Box>
            </Box>
          )}
        </Paper>
      </Box>

      <Box mt={3} display="flex" justifyContent="flex-end">
        <Button variant="contained" onClick={handleSave}>
          Save Changes
        </Button>
      </Box>
    </Box>
  );
}
