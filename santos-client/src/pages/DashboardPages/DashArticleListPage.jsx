import { useEffect, useState } from 'react';

import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';

import AddCircleIcon from '@mui/icons-material/AddCircle';

import { DataGrid } from '@mui/x-data-grid';

import {
  fetchArticles,
  createArticle,
  updateArticle,
} from '../../services/ArticleService';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '95%',
    sm: 600,
  },
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const DashArticleListPage = () => {
  const [open, setOpen] = useState(false);

  const [articles, setArticles] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');

  const [statusFilter, setStatusFilter] =
    useState('all');

  const initialArticle = {
    slug: '',
    title: '',
    content: '',
    preview: '',
    status: true,
  };

  const [newArticle, setNewArticle] =
    useState(initialArticle);

  const loadArticles = async () => {
    try {
      setLoading(true);

      const { data } = await fetchArticles();

      setArticles(data.articles || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleSave = async () => {
    try {
      await createArticle(newArticle);

      loadArticles();

      setOpen(false);

      setNewArticle(initialArticle);
    } catch (error) {
      console.error(error);
    }
  };

  const handleToggle = async (id, status) => {
    try {
      await updateArticle(id, {
        status: !status,
      });

      loadArticles();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredArticles = articles.filter(
    (article) => {
      const matchesSearch =
        article.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        article.slug
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'active'
          ? article.status
          : !article.status;

      return matchesSearch && matchesStatus;
    }
  );

  const columns = [
    {
      field: '_id',
      headerName: 'ID',
      flex: 1,
    },
    {
      field: 'slug',
      headerName: 'Slug',
      flex: 1,
    },
    {
      field: 'title',
      headerName: 'Title',
      flex: 1,
    },
    {
      field: 'preview',
      headerName: 'Preview',
      flex: 2,
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) =>
        params.row.status ? 'Active' : 'Disabled',
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      renderCell: (params) => (
        <Switch
          checked={params.row.status}
          onChange={() =>
            handleToggle(
              params.row._id,
              params.row.status
            )
          }
        />
      ),
    },
  ];

  return (
    <>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Typography variant="h4" fontWeight="bold">
          Articles
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={() => setOpen(true)}
        >
          Add Article
        </Button>
      </Stack>

      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 3 }}
      >
        <TextField
          fullWidth
          placeholder="Search Articles"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <FormControl sx={{ width: 200 }}>
          <InputLabel>Status</InputLabel>

          <Select
            value={statusFilter}
            label="Status"
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <MenuItem value="all">
              All Statuses
            </MenuItem>

            <MenuItem value="active">
              Active
            </MenuItem>

            <MenuItem value="disabled">
              Disabled
            </MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Box sx={{ height: 500 }}>
        <DataGrid
          rows={filteredArticles}
          columns={columns}
          getRowId={(row) => row._id}
          loading={loading}
          pageSizeOptions={[5, 10]}
        />
      </Box>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
      >
        <Box sx={modalStyle}>
          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Add Article
          </Typography>

          <Stack spacing={2} sx={{ mt: 3 }}>
            <TextField
              label="Slug"
              value={newArticle.slug}
              onChange={(e) =>
                setNewArticle({
                  ...newArticle,
                  slug: e.target.value,
                })
              }
            />

            <TextField
              label="Title"
              value={newArticle.title}
              onChange={(e) =>
                setNewArticle({
                  ...newArticle,
                  title: e.target.value,
                })
              }
            />

            <TextField
              multiline
              rows={4}
              label="Content"
              value={newArticle.content}
              onChange={(e) =>
                setNewArticle({
                  ...newArticle,
                  content: e.target.value,
                })
              }
            />

            <TextField
              label="Preview"
              value={newArticle.preview}
              onChange={(e) =>
                setNewArticle({
                  ...newArticle,
                  preview: e.target.value,
                })
              }
            />

            <Button
              variant="contained"
              onClick={handleSave}
            >
              Save Article
            </Button>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default DashArticleListPage;