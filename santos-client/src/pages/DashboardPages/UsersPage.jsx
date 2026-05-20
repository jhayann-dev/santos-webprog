import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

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
} from '@mui/material'

import AddCircleIcon from '@mui/icons-material/AddCircle'
import { DataGrid } from '@mui/x-data-grid'

import {
  fetchUsers,
  createUser,
  updateUser,
} from '../../services/UserService'

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '95%', sm: 600, md: 700 },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
}

const UsersPage = () => {
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editUserId, setEditUserId] = useState(null)

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const initialUserState = {
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    contactNumber: '',
    email: '',
    username: '',
    password: '',
    address: '',
    type: 'viewer',
    isActive: true,
  }

  const [newUser, setNewUser] = useState(initialUserState)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'))

    if (user?.type === 'editor') {
      navigate('/dashboard')
    }
  }, [navigate])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const { data } = await fetchUsers()
      setUsers(data?.users ?? [])
    } catch (error) {
      console.error(error)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleOpen = () => {
    setIsEditing(false)
    setEditUserId(null)
    setNewUser(initialUserState)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setIsEditing(false)
    setEditUserId(null)
  }

  const handleEdit = (id) => {
    const userToEdit = users.find((user) => user._id === id)

    if (!userToEdit) return

    setNewUser({ ...userToEdit, password: '' })
    setEditUserId(id)
    setIsEditing(true)
    setOpen(true)
  }

  const handleSaveUser = async () => {
    try {
      console.log('Submitting:', newUser)

      let response

      if (isEditing) {
        const updatedUser = { ...newUser }

        if (!updatedUser.password) {
          delete updatedUser.password
        }

        response = await updateUser(editUserId, updatedUser)
      } else {
        response = await createUser(newUser)
      }

      console.log('SUCCESS:', response.data)

      await loadUsers()
      handleClose()
    } catch (error) {
      console.log('ERROR:')
      console.log(error.response?.data || error.message)
    }
  }

  const handleToggleActive = async (id, isActive) => {
    try {
      await updateUser(id, { isActive: !isActive })
      loadUsers()
    } catch (error) {
      console.error(error)
    }
  }

  const columns1 = [
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      valueGetter: (_, row) =>
        `${row.firstName || ''} ${row.lastName || ''}`,
    },
    { field: 'age', headerName: 'Age', flex: 1 },
    { field: 'gender', headerName: 'Gender', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'type', headerName: 'Type', flex: 1 },
    { field: 'contactNumber', headerName: 'Contact', flex: 1 },
    { field: 'username', headerName: 'Username', flex: 1 },
    { field: 'address', headerName: 'Address', flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="contained"
            size="small"
            onClick={() => handleEdit(params?.row?._id)}
          >
            Edit
          </Button>

          <Switch
            checked={params?.row?.isActive ?? false}
            onChange={() =>
              handleToggleActive(params?.row?._id, params?.row?.isActive)
            }
          />
        </Box>
      ),
    },
  ]

  return (
    <>
      <Stack
        direction="row"
        sx={{
          mb: 5,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Users
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={handleOpen}
        >
          Add User
        </Button>
      </Stack>

      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <Typography variant="h5" fontWeight="bold">
            {isEditing ? 'Edit User' : 'Add User'}
          </Typography>

          <Stack spacing={2} sx={{ mt: 3 }}>
            <TextField
              label="First Name"
              variant="standard"
              value={newUser.firstName}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  firstName: e.target.value,
                })
              }
            />

            <TextField
              label="Last Name"
              variant="standard"
              value={newUser.lastName}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  lastName: e.target.value,
                })
              }
            />

            <TextField
              label="Age"
              variant="standard"
              value={newUser.age}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  age: e.target.value,
                })
              }
            />

            <FormControl variant="standard">
              <InputLabel>Gender</InputLabel>

              <Select
                value={newUser.gender}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    gender: e.target.value,
                  })
                }
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Mobile Number"
              variant="standard"
              value={newUser.contactNumber}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  contactNumber: e.target.value,
                })
              }
            />

            <TextField
              label="Address"
              variant="standard"
              value={newUser.address}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  address: e.target.value,
                })
              }
            />

            <TextField
              label="Email"
              variant="standard"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  email: e.target.value,
                })
              }
            />

            <FormControl variant="standard">
              <InputLabel>Type</InputLabel>

              <Select
                value={newUser.type}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    type: e.target.value,
                  })
                }
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="editor">Editor</MenuItem>
                <MenuItem value="viewer">Viewer</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Username"
              variant="standard"
              value={newUser.username}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  username: e.target.value,
                })
              }
            />

            <TextField
              label="Password"
              type="password"
              variant="standard"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  password: e.target.value,
                })
              }
            />

            <Stack direction="row" spacing={2}>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button
                fullWidth
                variant="contained"
                onClick={handleSaveUser}
              >
                {isEditing ? 'Save Changes' : 'Add User'}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Modal>

      <Box sx={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={users}
          columns={columns1}
          getRowId={(row) => row._id}
          loading={loading}
          pageSizeOptions={[10, 20, 50]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
          disableRowSelectionOnClick
        />
      </Box>
    </>
  )
}

export default UsersPage